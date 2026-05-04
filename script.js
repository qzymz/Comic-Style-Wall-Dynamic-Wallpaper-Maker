window.wallpaperPropertyListener = {
  applyUserProperties: function(properties) {
    if (properties.scrollSpeed && properties.scrollSpeed.value !== undefined) {
      document.documentElement.style.setProperty(
        '--scroll-duration',
        properties.scrollSpeed.value + 's'
      );
    }
    if (properties.characterScale && properties.characterScale.value !== undefined) {
      document.documentElement.style.setProperty(
        '--character-scale',
        properties.characterScale.value
      );
    }
  }
};
