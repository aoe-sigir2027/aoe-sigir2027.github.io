(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  menu.hidden = false;

  const setMenu = (open) => menu.setAttribute('aria-expanded', String(open));
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });

  const example = document.querySelector('.market-example');
  if (!example) return;

  const tabList = example.querySelector('.loop-tabs');
  const tabs = [...tabList.querySelectorAll('a')];
  const panels = tabs.map((tab) => document.getElementById(tab.hash.slice(1)));
  let syncStreet;
  const select = (index, fromStreet = false) => {
    tabs.forEach((tab, tabIndex) => {
      const active = index === tabIndex;
      tab.tabIndex = active ? 0 : -1;
      tab.setAttribute('aria-selected', String(active));
      panels[tabIndex].hidden = !active;
    });
    if (!fromStreet) syncStreet?.(panels[index].id);
  };

  example.classList.add('is-interactive');
  tabList.setAttribute('role', 'tablist');
  tabs.forEach((tab, index) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[index].id);
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', tab.id);
    panels[index].tabIndex = 0;

    tab.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (tab.getAttribute('aria-selected') !== 'true') select(index);
      history.replaceState(null, '', tab.hash);
    });

    tab.addEventListener('keydown', (event) => {
      if (event.key === ' ') {
        event.preventDefault();
        tab.click();
        return;
      }
      const destinations = {
        ArrowLeft: (index - 1 + tabs.length) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      const destination = destinations[event.key];
      if (destination === undefined) return;
      event.preventDefault();
      tabs[destination].focus();
      select(destination);
      history.replaceState(null, '', tabs[destination].hash);
    });
  });

  const selectFromHash = () => {
    const index = tabs.findIndex((tab) => tab.hash === location.hash);
    if (index >= 0) select(index);
    return index;
  };
  const daylight = document.querySelector('.daylight-toggle');
  if (daylight) {
    const scene = document.querySelector('.market-scene');
    daylight.hidden = false;
    daylight.addEventListener('click', () => {
      const isDay = scene.toggleAttribute('data-daylight');
      daylight.setAttribute('aria-pressed', String(isDay));
    });

    const frames = ['interaction', 'optimization', 'environment', 'feedback'];
    const markers = [...scene.querySelectorAll('.market-stop')];
    const consolePanel = scene.querySelector('.market-console');
    const traceButton = scene.querySelector('.dispatch-button');
    const traceLabel = scene.querySelector('.dispatch-label');
    const traceCaption = scene.querySelector('.dispatch-caption');
    const traceFeedback = scene.querySelector('.dispatch-feedback');
    const researchLink = scene.querySelector('.dispatch-link');
    let playback;

    scene.querySelector('.market-hotspots').hidden = false;
    traceButton.hidden = false;

    const stopName = (id) => document.getElementById(`tab-${id}`).textContent.trim();

    const showFrame = (frame) => {
      const returning = frame === 'feedback';
      const id = returning ? 'interaction' : frame;
      select(panels.findIndex(panel => panel.id === id), true);
      scene.dataset.activeStop = id;
      scene.toggleAttribute('data-return', returning);
      markers.forEach((marker) => marker.setAttribute('aria-pressed', String(marker.dataset.stop === id)));
      consolePanel.hidden = false;
      traceLabel.textContent = stopName(id);
      traceCaption.textContent = document.querySelector(`#${id} .loop-scope`).textContent.trim();
      traceFeedback.hidden = !returning;
      researchLink.hash = id;
      researchLink.hidden = false;
    };

    const stopPlayback = () => {
      window.clearInterval(playback);
      playback = undefined;
      scene.removeAttribute('data-playing');
      traceButton.textContent = 'Replay the loops';
    };

    syncStreet = (id) => {
      if (playback !== undefined) stopPlayback();
      showFrame(id);
    };
    example.addEventListener('focusin', () => {
      if (playback !== undefined) stopPlayback();
    });

    markers.forEach((marker) => {
      marker.title = stopName(marker.dataset.stop);
      marker.addEventListener('click', () => {
        stopPlayback();
        showFrame(marker.dataset.stop);
      });
    });

    traceButton.addEventListener('click', () => {
      if (playback !== undefined) {
        stopPlayback();
        return;
      }

      let step = 0;
      scene.setAttribute('data-playing', '');
      traceButton.textContent = 'Stop tour';
      showFrame(frames[step]);
      playback = window.setInterval(() => {
        step += 1;
        showFrame(frames[step]);
        if (step === frames.length - 1) stopPlayback();
      }, 6200);
    });
  }

  if (selectFromHash() < 0) select(0, true);
  window.addEventListener('hashchange', selectFromHash);
})();
