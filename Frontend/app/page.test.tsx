import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Home from './page';

const product = {
  name: 'Bruma de prueba',
  imageUrl: '/missing-image.png',
  type: 'Aromaterapia',
  classification: 'Clasificación de prueba',
  notes: 'Notas olfativas de prueba',
  author: 'Autoría de prueba',
  origin: 'Origen de prueba',
  priceRange: { min: '12.00', max: '18.00' },
};

const productTypes = [
  { name: 'Aromaterapia', imageUrl: null, description: 'Aromas para tus espacios.' },
  { name: 'Perfumería', imageUrl: '/perfumeria.png', description: 'Fragancias para tu piel.' },
  { name: 'Loción', imageUrl: null, description: null },
];

function jsonResponse(data: unknown) {
  return Promise.resolve({
    ok: true,
    json: async () => data,
  } as Response);
}

beforeEach(() => {
  global.fetch = jest.fn(async (input: RequestInfo | URL) => {
    const url = String(input);

    if (url.endsWith('/catalog/types')) {
      return jsonResponse(productTypes);
    }

    return jsonResponse(url.includes('type=Perfumer%C3%ADa') ? [] : [product]);
  }) as jest.MockedFunction<typeof fetch>;
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('catalog page', () => {
  it('shows an empty state when a selected type has no matching products', async () => {
    render(<Home />);

    expect(await screen.findByRole('heading', { name: 'Bruma de prueba' })).toBeInTheDocument();
    fireEvent.click(await screen.findByRole('button', { name: /Perfumería Fragancias para tu piel/ }));

    expect(await screen.findByRole('heading', { name: 'Perfumería' })).toBeInTheDocument();
    expect(within(screen.getByRole('region', { name: 'Perfumería' })).getByText('Fragancias para tu piel.'))
      .toBeInTheDocument();
    expect(screen.queryByText('No hay esencias de este tipo por ahora.')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Continuar al catálogo' }));

    expect(await screen.findByText('No hay esencias de este tipo por ahora.')).toBeInTheDocument();
    expect(screen.getByText('0 esencias')).toHaveFocus();
    const allTypesButton = screen.getByRole('button', { name: /^Todos los tipos/ });
    expect(screen.getByRole('button', { name: 'Ver todos los tipos' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Bruma de prueba' })).not.toBeInTheDocument();

    fireEvent.click(allTypesButton);

    expect(await screen.findByRole('heading', { name: 'Bruma de prueba' })).toBeInTheDocument();
    expect(allTypesButton).toHaveAttribute('aria-pressed', 'true');
  });

  it('filters incompatible product payload rows when a type is selected', async () => {
    const incompatibleProduct = {
      ...product,
      name: 'Fragancia incompatible',
      type: 'Perfumería',
    };
    global.fetch = jest.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.endsWith('/catalog/types')) {
        return jsonResponse(productTypes);
      }
      if (url.includes('type=Aromaterapia')) {
        return jsonResponse([product, incompatibleProduct]);
      }
      return jsonResponse([product]);
    }) as jest.MockedFunction<typeof fetch>;

    render(<Home />);

    fireEvent.click(await screen.findByRole('button', { name: /Aromaterapia Aromas para tus espacios/ }));
    expect(await screen.findByRole('heading', { name: 'Aromaterapia' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Continuar al catálogo' }));

    expect(await screen.findByRole('heading', { name: 'Bruma de prueba' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Fragancia incompatible' })).not.toBeInTheDocument();
  });

  it('shows available type metadata and stable fallbacks for missing metadata', async () => {
    render(<Home />);

    expect(await screen.findByRole('img', { name: 'Imagen de Perfumería' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Loción Descripción no disponible/ }));

    const typeInformation = await screen.findByRole('region', { name: 'Loción' });
    expect(within(typeInformation).getByText('Descripción no disponible.')).toBeInTheDocument();
    expect(within(typeInformation).getByText('Imagen no disponible')).toBeInTheDocument();
  });

  it('keeps type choices keyboard focusable and exposes the active filter state', async () => {
    const user = userEvent.setup();
    render(<Home />);

    const typeButton = await screen.findByRole('button', { name: /Aromaterapia Aromas para tus espacios/ });
    typeButton.focus();

    expect(document.activeElement).toBe(typeButton);
    expect(typeButton).toHaveAttribute('type', 'button');
    expect(typeButton.tabIndex).toBe(0);

    await user.keyboard('{Enter}');
    expect(await screen.findByRole('heading', { name: 'Aromaterapia' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Volver al catálogo' })).toHaveFocus();

    fireEvent.click(screen.getByRole('button', { name: 'Volver al catálogo' }));
    await waitFor(() => expect(typeButton).toHaveFocus());
  });

  it('keeps products available and allows retry when type metadata fails', async () => {
    let typeAttempts = 0;
    global.fetch = jest.fn(async (input: RequestInfo | URL) => {
      if (String(input).endsWith('/catalog/types')) {
        typeAttempts += 1;
        if (typeAttempts === 1) {
          throw new Error('Type metadata unavailable');
        }
        return jsonResponse(productTypes);
      }

      return jsonResponse([product]);
    }) as jest.MockedFunction<typeof fetch>;

    render(<Home />);

    expect(await screen.findByRole('heading', { name: 'Bruma de prueba' })).toBeInTheDocument();
    expect(await screen.findByText('No pudimos cargar los tipos. El catálogo sigue disponible.'))
      .toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Reintentar tipos' }));

    expect(await screen.findByRole('button', { name: /Perfumería Fragancias para tu piel/ }))
      .toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Bruma de prueba' })).toBeInTheDocument();
  });

  it('opens complete fragrance details by keyboard and returns focus on close', async () => {
    const user = userEvent.setup();
    render(<Home />);

    const cardButton = await screen.findByRole('button', { name: 'Ver información de Bruma de prueba' });
    cardButton.focus();
    await user.keyboard('{Enter}');

    const detail = await screen.findByRole('region', { name: 'Bruma de prueba' });
    expect(within(detail).getByText('Clasificación de prueba')).toBeInTheDocument();
    expect(within(detail).getByText('Notas olfativas de prueba')).toBeInTheDocument();
    expect(within(detail).getByText('Autoría de prueba')).toBeInTheDocument();
    expect(within(detail).getByText('Origen de prueba')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Volver al catálogo' })).toHaveFocus();

    await user.keyboard('{Enter}');

    await waitFor(() => expect(cardButton).toHaveFocus());
  });

  it('opens partial fragrance metadata with stable fallbacks and keeps a broken image usable', async () => {
    const partialProduct = {
      ...product,
      imageUrl: '/missing-detail-image.png',
      classification: null,
      notes: null,
      author: null,
      origin: null,
    };
    global.fetch = jest.fn(async (input: RequestInfo | URL) => {
      if (String(input).endsWith('/catalog/types')) {
        return jsonResponse(productTypes);
      }
      return jsonResponse([partialProduct]);
    }) as jest.MockedFunction<typeof fetch>;

    render(<Home />);

    fireEvent.click(await screen.findByRole('button', { name: 'Ver información de Bruma de prueba' }));

    const detail = await screen.findByRole('region', { name: 'Bruma de prueba' });
    expect(within(detail).getByText('Clasificación no disponible.')).toBeInTheDocument();
    expect(within(detail).getByText('Notas olfativas no disponibles.')).toBeInTheDocument();
    expect(within(detail).getByText('Autor no disponible.')).toBeInTheDocument();
    expect(within(detail).getByText('Origen no disponible.')).toBeInTheDocument();

    const image = within(detail).getByRole('img', { name: 'Bruma de prueba' });
    fireEvent.error(image);

    expect(within(detail).getByText('Essenza mía')).toBeInTheDocument();
    expect(within(detail).queryByRole('img', { name: 'Bruma de prueba' })).not.toBeInTheDocument();
  });

  it('keeps the product details visible when its image fails to load', async () => {
    render(<Home />);

    const image = await screen.findByRole('img', { name: 'Bruma de prueba' });
    fireEvent.error(image);

    expect(screen.getAllByText('Essenza mía')).toHaveLength(2);
    expect(screen.getByRole('heading', { name: 'Bruma de prueba' })).toBeInTheDocument();
    expect(screen.getByText('Rango de catálogo').parentElement).toHaveTextContent('12,00 – 18,00');
    await waitFor(() => expect(screen.queryByRole('img', { name: 'Bruma de prueba' })).not.toBeInTheDocument());
  });
});