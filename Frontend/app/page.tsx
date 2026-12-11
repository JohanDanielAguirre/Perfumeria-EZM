'use client';

import { useEffect, useRef, useState } from 'react';

type CatalogProduct = {
  name: string;
  imageUrl: string | null;
  type: string;
  classification: string | null;
  notes: string | null;
  author: string | null;
  origin: string | null;
  priceRange: {
    min: string;
    max: string;
  };
};

type CatalogType = {
  name: string;
  imageUrl: string | null;
  description: string | null;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

function formatPrice(price: string) {
  return new Intl.NumberFormat('es', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(price));
}

function ProductArtwork({ product }: { product: CatalogProduct }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!product.imageUrl || imageFailed) {
    return (
      <div className="product-artwork product-artwork-fallback" aria-label="Imagen no disponible">
        <span className="fallback-mark" aria-hidden="true" />
        <span className="fallback-caption">Essenza mía</span>
      </div>
    );
  }

  return (
    <div className="product-artwork">
      <img
        src={product.imageUrl}
        alt={product.name}
        loading="lazy"
        onError={() => setImageFailed(true)}
      />
    </div>
  );
}

function TypeArtwork({ productType, featured = false }: { productType: CatalogType; featured?: boolean }) {
  const [imageFailed, setImageFailed] = useState(false);
  const artworkClass = `type-artwork${featured ? ' type-artwork-featured' : ''}`;

  if (!productType.imageUrl || imageFailed) {
    return (
      <div className={`${artworkClass} type-artwork-fallback`} aria-hidden="true">
        <span className="type-artwork-mark" />
        <span>Imagen no disponible</span>
      </div>
    );
  }

  return (
    <div className={artworkClass}>
      <img
        src={productType.imageUrl}
        alt={`Imagen de ${productType.name}`}
        loading="lazy"
        onError={() => setImageFailed(true)}
      />
    </div>
  );
}

export default function Home() {
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [types, setTypes] = useState<CatalogType[]>([]);
  const [selectedType, setSelectedType] = useState('');
  const [typeInfo, setTypeInfo] = useState<CatalogType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [requestNumber, setRequestNumber] = useState(0);
  const [typesLoading, setTypesLoading] = useState(true);
  const [typesError, setTypesError] = useState(false);
  const [typesRequestNumber, setTypesRequestNumber] = useState(0);
  const [fragranceInfo, setFragranceInfo] = useState<CatalogProduct | null>(null);
  const returnFocusRef = useRef<HTMLButtonElement | null>(null);
  const infoBackButtonRef = useRef<HTMLButtonElement | null>(null);
  const fragranceBackButtonRef = useRef<HTMLButtonElement | null>(null);
  const fragranceCardRef = useRef<HTMLButtonElement | null>(null);
  const catalogResultCountRef = useRef<HTMLDivElement | null>(null);
  const focusCatalogOnCloseRef = useRef(false);

  useEffect(() => {
    const controller = new AbortController();
    const query = selectedType ? `?type=${encodeURIComponent(selectedType)}` : '';

    async function loadProducts() {
      setLoading(true);
      setError(false);

      try {
        const response = await fetch(`${API_URL}/catalog/products${query}`, { signal: controller.signal });
        if (!response.ok) {
          throw new Error('Product request failed');
        }

        const fetchedProducts = await response.json() as CatalogProduct[];
        setProducts(selectedType
          ? fetchedProducts.filter((product) => product.type === selectedType)
          : fetchedProducts);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadProducts();
    return () => controller.abort();
  }, [selectedType, requestNumber]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadTypes() {
      setTypesLoading(true);
      setTypesError(false);

      try {
        const response = await fetch(`${API_URL}/catalog/types`, { signal: controller.signal });
        if (!response.ok) {
          throw new Error('Type metadata request failed');
        }

        setTypes(await response.json() as CatalogType[]);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setTypes([]);
          setTypesError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setTypesLoading(false);
        }
      }
    }

    void loadTypes();
    return () => controller.abort();
  }, [typesRequestNumber]);

  useEffect(() => {
    if (typeInfo) {
      infoBackButtonRef.current?.focus();
      return;
    }

    if (fragranceInfo) {
      fragranceBackButtonRef.current?.focus();
      return;
    }

    if (fragranceCardRef.current) {
      fragranceCardRef.current.focus();
      fragranceCardRef.current = null;
      return;
    }

    if (focusCatalogOnCloseRef.current) {
      focusCatalogOnCloseRef.current = false;
      catalogResultCountRef.current?.focus();
      return;
    }

    returnFocusRef.current?.focus();
    returnFocusRef.current = null;
  }, [typeInfo, fragranceInfo]);

  return (
    <main className="catalog-shell">
      <header className="site-header">
        <a className="wordmark" href="/" aria-label="Essenza mía, inicio">
          <span className="wordmark-symbol" aria-hidden="true">e</span>
          <span>essenza mía</span>
        </a>
        <span className="header-note">Aromas para tu ritmo</span>
      </header>

      <section className="catalog-intro" aria-labelledby="catalog-title">
        <p className="eyebrow">ESENCIAS PARA CADA DÍA</p>
        <h1 id="catalog-title">Encuentra tu esencia</h1>
        <p className="intro-copy">Fragancias y aromas para acompañar tu piel y tu espacio.</p>
      </section>

      <section className="catalog-content" aria-label="Catálogo de productos">
        <section className="type-navigation" aria-labelledby="type-navigation-title" hidden={Boolean(typeInfo)}>
          <h2 id="type-navigation-title">Explora por tipo</h2>
          {typesError ? (
            <div className="type-metadata-state" role="status">
              <p>No pudimos cargar los tipos. El catálogo sigue disponible.</p>
              <button
                type="button"
                className="retry-button"
                onClick={() => setTypesRequestNumber((value) => value + 1)}
              >
                Reintentar tipos
              </button>
            </div>
          ) : typesLoading ? (
            <p className="type-metadata-state" role="status">Cargando tipos...</p>
          ) : types.length === 0 ? (
            <p className="type-metadata-state" role="status">No hay tipos disponibles por ahora.</p>
          ) : (
            <div className="type-choice-grid" role="group" aria-label="Filtrar por tipo">
              <button
                type="button"
                className="type-choice type-choice-all"
                aria-pressed={selectedType === ''}
                onClick={() => setSelectedType('')}
              >
                <span className="type-artwork type-artwork-all" aria-hidden="true">
                  <span className="type-artwork-mark" />
                  <span>Catálogo completo</span>
                </span>
                <span className="type-choice-copy">
                  <span className="type-choice-name">Todos los tipos</span>
                  <span className="type-choice-description">Descubre todas las esencias.</span>
                </span>
              </button>
              {types.map((productType) => (
                <button
                  type="button"
                  className="type-choice"
                  key={productType.name}
                  onClick={(event) => {
                    returnFocusRef.current = event.currentTarget;
                    setTypeInfo(productType);
                  }}
                >
                  <TypeArtwork productType={productType} />
                  <span className="type-choice-copy">
                    <span className="type-choice-name">{productType.name}</span>
                    <span className="type-choice-description">
                      {productType.description || 'Descripción no disponible.'}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>

        {typeInfo && (
          <section className="type-information" aria-labelledby="type-information-title">
            <button
              ref={infoBackButtonRef}
              type="button"
              className="type-information-back"
              onClick={() => setTypeInfo(null)}
            >
              Volver al catálogo
            </button>
            <div className="type-information-layout">
              <TypeArtwork productType={typeInfo} featured />
              <div className="type-information-copy">
                <p className="eyebrow">TIPO DE PRODUCTO</p>
                <h2 id="type-information-title">{typeInfo.name}</h2>
                <p>{typeInfo.description || 'Descripción no disponible.'}</p>
                <button
                  type="button"
                  className="retry-button"
                  onClick={() => {
                    returnFocusRef.current = null;
                    focusCatalogOnCloseRef.current = true;
                    setSelectedType(typeInfo.name);
                    setTypeInfo(null);
                  }}
                >
                  Continuar al catálogo
                </button>
              </div>
            </div>
          </section>
        )}

        {fragranceInfo && (
          <section className="fragrance-information" aria-labelledby="fragrance-information-title">
            <button
              ref={fragranceBackButtonRef}
              type="button"
              className="fragrance-information-back"
              onClick={() => setFragranceInfo(null)}
            >
              Volver al catálogo
            </button>
            <div className="fragrance-information-layout">
              <ProductArtwork product={fragranceInfo} />
              <div className="fragrance-information-copy">
                <p className="eyebrow">{fragranceInfo.type}</p>
                <h2 id="fragrance-information-title">{fragranceInfo.name}</h2>
                <dl className="fragrance-meta">
                  <div>
                    <dt>Clasificación</dt>
                    <dd>{fragranceInfo.classification || 'Clasificación no disponible.'}</dd>
                  </div>
                  <div>
                    <dt>Notas olfativas</dt>
                    <dd>{fragranceInfo.notes || 'Notas olfativas no disponibles.'}</dd>
                  </div>
                  <div>
                    <dt>Autor</dt>
                    <dd>{fragranceInfo.author || 'Autor no disponible.'}</dd>
                  </div>
                  <div>
                    <dt>Origen</dt>
                    <dd>{fragranceInfo.origin || 'Origen no disponible.'}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>
        )}

        <div className="catalog-results" hidden={Boolean(typeInfo) || Boolean(fragranceInfo)}>
          <div className="catalog-toolbar">
            <div ref={catalogResultCountRef} className="result-count" aria-live="polite" tabIndex={-1}>
              {loading ? 'Cargando catálogo' : `${products.length} ${products.length === 1 ? 'esencia' : 'esencias'}`}
            </div>
          </div>

          {error ? (
            <div className="state-panel" role="alert">
              <span className="state-kicker">NO PUDIMOS CARGARLO</span>
              <h2>El catálogo no está disponible ahora.</h2>
              <p>Prueba de nuevo en un momento.</p>
              <button type="button" className="retry-button" onClick={() => setRequestNumber((value) => value + 1)}>
                Reintentar
              </button>
            </div>
          ) : loading ? (
            <div className="loading-grid" aria-label="Cargando productos" aria-busy="true">
              {Array.from({ length: 3 }, (_, index) => <div className="loading-tile" key={index} />)}
            </div>
          ) : products.length === 0 ? (
            <div className="state-panel empty-state">
              <span className="state-kicker">SIN RESULTADOS</span>
              <h2>No hay esencias de este tipo por ahora.</h2>
              <p>Explora todos los tipos para descubrir el catálogo completo.</p>
              {selectedType && (
                <button type="button" className="retry-button" onClick={() => setSelectedType('')}>
                  Ver todos los tipos
                </button>
              )}
            </div>
          ) : (
            <div className="product-grid">
              {products.map((product) => (
                <article className="product-card" key={`${product.type}:${product.name}`}>
                  <button
                    type="button"
                    className="product-card-button"
                    aria-label={`Ver información de ${product.name}`}
                    onClick={(event) => {
                      fragranceCardRef.current = event.currentTarget;
                      setFragranceInfo(product);
                    }}
                  >
                    <ProductArtwork product={product} />
                    <div className="product-details">
                      <p className="product-type">{product.type}</p>
                      <h2>{product.name}</h2>
                      <div className="product-price">
                        <span>Rango de catálogo</span>
                        <strong>
                          {formatPrice(product.priceRange.min)}
                          {product.priceRange.min !== product.priceRange.max && (
                            <> <span aria-hidden="true">–</span> {formatPrice(product.priceRange.max)}</>
                          )}
                        </strong>
                      </div>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <footer className="site-footer">
        <span>Essenza mía</span>
        <span>Un ritual, a tu manera.</span>
      </footer>
    </main>
  );
}