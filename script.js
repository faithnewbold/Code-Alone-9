// Name: Faith Newbold
// Description: Creating a social media post generator

// Use this function to get an image source out of the the image upload box.
function getImageFromUpload(){
    let image = document.querySelector("#imageUpload").files[0];
    return URL.createObjectURL(image);
}

// get the elements needed
const usernameInput = document.querySelector("#username");
const postTextArea = document.querySelector("#postText");
const imageUploadInput = document.querySelector("#imageUpload");
const imageStyleSelect = document.querySelector("#imageStyle");
const previewUsername = document.querySelector(".profile-name");
const previewText = document.querySelector(".post-text");
const previewImage = document.querySelector("#previewImage");

// live username preview
function updateUsername() {
    const username = usernameInput.value.trim();
    previewUsername.textContent = username || "User Name";
};

// image upload and preview
function updateImagePreview() {
    const imageSrc = getImageFromUpload();
    previewImage.src = imageSrc;
};

// live post text preview
function updatePostText() {
    const text = postTextArea.value.trim();
    previewText.textContent = text || "Your post will show here...";
};

// image style selection
function updateImageStyle() {
    const selectedStyle = imageStyleSelect.value;
    previewImage.className = `post-image ${selectedStyle}`;
};

// create the event listeners
usernameInput.addEventListener("input", updateUsername);
imageUploadInput.addEventListener("change", updateImagePreview);
postTextArea.addEventListener("input", updatePostText);
imageStyleSelect.addEventListener("change", updateImageStyle);