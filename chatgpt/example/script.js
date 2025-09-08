window.addEventListener('scroll', function() {
  var sections = document.querySelectorAll('.section');
  var currentPosition = window.pageYOffset;

  sections.forEach(function(section) {
    var sectionTop = section.offsetTop;
    var sectionHeight = section.offsetHeight;

    if (currentPosition >= sectionTop && currentPosition < (sectionTop + sectionHeight)) {
      section.classList.add('active');
    } else {
      section.classList.remove('active');
    }
  });
});
