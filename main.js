document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.btn[data-exercise]');
  let currentScript = null;

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove the previously loaded script
      if (currentScript) {
        document.body.removeChild(currentScript);
        currentScript = null;
      }

      // Reset button styles
      buttons.forEach(btn => btn.classList.remove('active'));

      // Get the exercise file from the data attribute
      const exerciseFile = button.dataset.exercise;

      // Create a new script element
      const script = document.createElement('script');
      script.src = exerciseFile;
      script.onload = () => {
        console.log(`Loaded ${exerciseFile}`);
      };
      script.onerror = () => {
        console.error(`Error loading ${exerciseFile}`);
      };

      // Append the script to the body
      document.body.appendChild(script);
      currentScript = script;

      // Add active style to the clicked button
      button.classList.add('active');
    });
  });
});
