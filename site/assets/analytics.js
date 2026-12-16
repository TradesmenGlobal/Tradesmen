(() => {
  if (!['tradesmenglobal.com', 'www.tradesmenglobal.com'].includes(location.hostname)) return;

  const measurementId = 'G-NR6F87X0GQ';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', measurementId);

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.append(script);
})();
