// Copy buttons only appear when the browser supports copying
if (navigator.clipboard) {
  document.querySelectorAll('[data-copy]').forEach(function (button) {
    var label = button.querySelector('span'), timer;
    button.hidden = false;
    button.addEventListener('click', function () {
      navigator.clipboard.writeText(button.dataset.copy).then(function () {
        label.textContent = 'Copied';
        document.getElementById('status').textContent = 'Copied ' + button.dataset.copy;
      }, function () {
        label.textContent = 'Could not copy';
      }).then(function () {
        clearTimeout(timer);
        timer = setTimeout(function () { label.textContent = 'Copy username'; }, 1800);
      });
    });
  });
}
