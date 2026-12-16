(() => {
  // Set this to the real GA4 ID (format: G-XXXXXXXXXX) to enable analytics.
  const GA4_MEASUREMENT_ID = 'G-DXNNF06BHY';
  const validMeasurementId = /^G-[A-Z0-9]+$/i.test(GA4_MEASUREMENT_ID);

  if (validMeasurementId) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA4_MEASUREMENT_ID);

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_MEASUREMENT_ID)}`;
    document.head.appendChild(script);
  }

  window.mw3Track = (eventName, parameters = {}) => {
    if (validMeasurementId && typeof window.gtag === 'function') {
      window.gtag('event', eventName, parameters);
    }
  };

  const page = document.body;
  const pageType = page.dataset.mw3PageType;
  if (pageType === 'model') {
    trackModelEvent('view_item', page);
  } else if (pageType === 'category') {
    window.mw3Track('view_item_list', {
      item_list_name: page.dataset.categoryName,
      item_list_id: page.dataset.categoryId
    });
  }

  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const explicitEvent = target.closest('[data-mw3-event]');
    if (explicitEvent) {
      const eventName = explicitEvent.dataset.mw3Event;
      trackModelEvent(eventName === 'download_free' ? 'file_download' : eventName, explicitEvent, {
        link_url: explicitEvent.href || undefined,
        link_domain: explicitEvent.href ? getHost(explicitEvent.href) : undefined
      });
      return;
    }

    const categoryLink = target.closest('a[href^="#category-"]');
    if (categoryLink) {
      const categoryId = categoryLink.getAttribute('href').replace('#category-', '');
      window.mw3Track('view_item_list', { item_list_id: categoryId });
      return;
    }

    const card = target.closest('.card[aria-label^="Ver detalle de "]');
    if (card && !card.closest('.category-preview')) {
      trackModelEvent('select_item', card, { item_list_name: 'Model catalog' });
      return;
    }

    const featuredModelButton = target.closest('#home-hero-buy');
    if (featuredModelButton) {
      trackModelEvent('select_item', featuredModelButton, { item_list_name: 'Featured models' });
      return;
    }

    const downloadLink = target.closest('#modal-dl[href], .m2-pill.dl[href]');
    if (downloadLink && !downloadLink.classList.contains('modal-dl-soon')) {
      trackModelEvent('file_download', downloadLink, {
        link_url: downloadLink.href,
        link_domain: getHost(downloadLink.href),
        link_text: downloadLink.textContent.trim()
      });
      return;
    }

    const purchaseLink = target.closest('.modal-buy[href], .m2-buy[href]');
    if (purchaseLink) {
      trackModelEvent('begin_checkout', purchaseLink, {
        link_url: purchaseLink.href,
        link_domain: getHost(purchaseLink.href)
      });
      return;
    }

    const updateDownload = target.closest('.update-item-dl[href], .m2-update-dl[href]');
    if (updateDownload) {
      trackModelEvent('file_download', updateDownload, {
        link_url: updateDownload.href,
        link_domain: getHost(updateDownload.href),
        link_text: updateDownload.textContent.trim(),
        download_type: 'model_update'
      });
      return;
    }

    const link = target.closest('a[href^="http"]');
    if (link) {
      window.mw3Track('click_external_link', { link_domain: getHost(link.href) });
    }
  });

  const search = document.getElementById('search');
  if (search) {
    let searchTimer;
    search.addEventListener('input', () => {
      window.clearTimeout(searchTimer);
      if (!search.value.trim()) return;
      searchTimer = window.setTimeout(() => window.mw3Track('search'), 500);
    }, { passive: true });
  }

  function getHost(url) {
    try {
      return new URL(url, window.location.href).hostname;
    } catch (error) {
      return undefined;
    }
  }

  function trackModelEvent(eventName, element, extraParameters = {}) {
    const modelName = element.dataset.modelName ||
      page.dataset.modelName ||
      page.dataset.activeModelName ||
      getCardModelName(element);
    if (!modelName) {
      window.mw3Track(eventName, extraParameters);
      return;
    }

    const modelCategory = element.dataset.modelCategory ||
      page.dataset.modelCategory ||
      page.dataset.activeModelCategory;
    const item = {
      item_id: toItemId(modelName),
      item_name: modelName
    };
    if (modelCategory) item.item_category = modelCategory;

    window.mw3Track(eventName, {
      model_name: modelName,
      items: [item],
      ...extraParameters
    });
  }

  function getCardModelName(element) {
    const card = element.closest('.card[aria-label^="Ver detalle de "]');
    if (card) return card.getAttribute('aria-label').replace(/^Ver detalle de /, '');
    return undefined;
  }

  function toItemId(name) {
    return name.normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }
})();
