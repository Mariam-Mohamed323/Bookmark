var siteNameInput = document.getElementById("siteName");
var siteUrlInput = document.getElementById("siteUrl");
var tbodyData = document.getElementById("tbodyData");
var errorModal = document.getElementById("errorModal");
var bookmarkList;

if (localStorage.getItem("bookmarks") != null) {
    bookmarkList = JSON.parse(localStorage.getItem("bookmarks"));
    displayBookmark(bookmarkList);
} else {
    bookmarkList = [];
}


// Add Bookmark Function
function addBookmark() {
    if (validateForm(siteNameInput) &&
        validateForm(siteUrlInput)
    ) {
        var bookmark = {
            name: siteNameInput.value,
            url: siteUrlInput.value,
        }
        bookmarkList.push(bookmark);
        console.log(bookmarkList);
        localStorage.setItem("bookmarks", JSON.stringify(bookmarkList));
        clearBookmark();
        displayBookmark(bookmarkList);
    } else {
        errorModal.classList.remove("d-none")
    }
}

// Clear Bookmark Function
function clearBookmark() {
    siteNameInput.value = null;
    siteUrlInput.value = null;
}

// Display Bookmark Function
function displayBookmark(arr) {
    var cartoona = ``;
    for (var i = 0; i < arr.length; i++){
        cartoona += `
        <tr class="ptS fw-normal fs-6">
        <td class="bg-light">${i+1}</td>
        <td class="bg-light">${arr[i].name}</td>
        <td class="bg-light">
        <button onclick="visitSiteBookmark(${i})" class="visit btn text-white"><i class="fa-solid fa-eye pe-1"></i> Visit</button>
        </td>
        <td class="bg-light">
        <button onclick="deleteBookmark(${i})" class="delete btn text-white"><i class="fa-solid fa-trash-can"></i> Delete</button>
        </td>
        </tr>
        `
    }
    tbodyData.innerHTML = cartoona;
}


// Delete Bookmark Function
function deleteBookmark(deletedIndex) {
    console.log(deletedIndex);
    bookmarkList.splice(deletedIndex, 1);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarkList));
    displayBookmark(bookmarkList);
}


// Visit Site Bookmark Function
function visitSiteBookmark(visitIndex) {
    var url = bookmarkList[visitIndex].url;
    if (!url.startsWith("https://") && !url.startsWith("http://")) {
        url = "https://" + url;
    }
    window.open(url,"_blank")
}


// Validate Form Function
function validateForm(element) {
    console.log(element.id);
    
    var regex = {
        siteName: /^[\w-]{3,20}\s?\w{0,10}$/,
        siteUrl: /(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})/,
    }
    console.log(regex[element.id]);

    // console.log(regex.test(siteNameInput.value));
    if (regex[element.id].test(element.value)) {
        element.classList.add('is-valid');
        element.classList.remove('is-invalid');
        return true
    } else {
        element.classList.remove('is-valid');
        element.classList.add('is-invalid');
        return false
    }
} 


// Close Error Model
function closeDiv() {
    errorModal.classList.add("d-none")
}