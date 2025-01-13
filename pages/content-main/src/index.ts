console.log('content script main loaded');

const eventsToListenFor = ['webpack.full_ready'];

eventsToListenFor.forEach(eventName => {
  window.WPP.on(eventName, (...args) => {
    console.debug('👁 event', eventName);
    window.postMessage({ origin: 'WPP', type: eventName, ...args }, '*');
  });
});
