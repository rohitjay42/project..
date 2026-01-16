function toggleNavbar() {
  var navbarLinks = document.getElementById('navbarLinks');
  if (navbarLinks.style.display === 'block') {
      navbarLinks.style.display = 'none';
  } else {
      navbarLinks.style.display = 'block';
  }
}

//  search button
function performSearch() {
  var searchInput = document.getElementById('searchInput').value;
  var searchResult = document.getElementById('searchResult');
  
  if (searchInput.trim() === "") {
      searchResult.innerHTML = "Please enter a search term.";
      return;
  }

  // searchResult.innerHTML = searchInput;
}

// Function to toggle the navbar on smaller screens
function toggleNavbar() {
  const navbarLinks = document.getElementById('navbarLinks');
  // Toggle the 'active' class to show/hide the navbar links
  navbarLinks.classList.toggle('active');
}

// Function to perform search when "Go" button is clicked
function performSearch() {
  const searchInput = document.getElementById('searchInput').value;
  const searchResult = document.getElementById('searchResult');

  if (searchInput.trim() === "") {
      searchResult.innerHTML = "<p>Please enter a valid city.</p>";
      return;
  }

  // Perform a mock search (can be replaced with actual search logic or API call)
  searchResult.innerHTML = `<p>Searching for vets in "${searchInput}"...</p>`;

  // Here you can add code to fetch actual data from a server or database for the search result.
  // For now, this is just a mock response.
  setTimeout(() => {
      searchResult.innerHTML = `<p>Found several vets in "${searchInput}"! Please check below:</p>`;
      // Here you can populate search results dynamically
      searchResult.innerHTML += "<ul><li>Vet 1 - Address: XYZ</li><li>Vet 2 - Address: ABC</li></ul>";
  }, 2000); // Simulating a delay like fetching data from a server
}

function animateCount(id, targetNumber) {
  let currentNumber = 0;
  const element = document.getElementById(id);
  element.style.opacity = 1; // Make the number visible

  const interval = setInterval(() => {
    currentNumber += Math.floor(targetNumber / 100); // Increment by a fraction
    element.textContent = currentNumber;

    if (currentNumber >= targetNumber) {
      clearInterval(interval);
      element.textContent = targetNumber; // Ensure the final number is set
    }
  }, 30); // Adjust the speed of counting (lower is faster)
}

// Call the function with the target number for each box
window.onload = () => {
  animateCount('countVets', 15000);
  animateCount('countHospitals',1000);
  animateCount('countAnimals', 10000);
  animateCount('countMembers', 5000);
};

  const imageUpload = document.getElementById('imageUpload');
  const imagePreview = document.getElementById('imagePreview');

  imageUpload.addEventListener('change', function() {
    const file = this.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onload = function(e) {
        imagePreview.innerHTML = `<img src="${e.target.result}" alt="Preview" class="preview-image">`;
      }

      reader.readAsDataURL(file); // Read the file as a data URL
    } else {
      imagePreview.innerHTML = ''; // Clear the preview if no file is selected
    }
  });
