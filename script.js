// DOM Elements
const form = document.getElementById('scene-form');
const combineBtn = document.getElementById('combine-btn');
const combinedPrompt = document.getElementById('combined-prompt');
const generateBtn = document.getElementById('generate-btn');
const output = document.getElementById('output');
const imagesContainer = document.getElementById('images-container');

// Preview Functions for Uploads
function previewImages(input, container) {
    container.innerHTML = '';
    Array.from(input.files).forEach(file => {
        const reader = new FileReader();
        reader.onload = e => {
            const img = document.createElement('img');
            img.src = e.target.result;
            container.appendChild(img);
        };
        reader.readAsDataURL(file);
    });
}

// Event Listeners for Previews
document.getElementById('character-images').addEventListener('change', e => previewImages(e.target, document.getElementById('character-previews')));
document.getElementById('location-ref').addEventListener('change', e => previewImages(e.target, document.getElementById('location-preview')));
document.getElementById('style-ref').addEventListener('change', e => previewImages(e.target, document.getElementById('style-preview')));

// Combine Prompt Function
combineBtn.addEventListener('click', () => {
    const description = document.getElementById('scene-description').value;
    const camera = document.getElementById('camera-angle').value;
    const lighting = document.getElementById('lighting').value;
    const lens = document.getElementById('lens').value;
    const numImages = document.getElementById('num-images').value;

    // Build detailed prompt
    let prompt = `Generate a cinematic scene with the following: `;
    prompt += `Scene description: ${description}. `;
    prompt += `Camera angle: ${camera}. `;
    prompt += `Lighting: ${lighting}. `;
    prompt += `Lens/Perspective: ${lens}. `;
    prompt += `Incorporate the uploaded character images as the main subjects. `;
    if (document.getElementById('location-ref').files.length > 0) prompt += `Use the location reference image for the setting. `;
    if (document.getElementById('style-ref').files.length > 0) prompt += `Apply the style from the reference image for a cinematic look. `;
    prompt += `Produce ${numImages} high-resolution images.`;

    combinedPrompt.value = prompt;
    combinedPrompt.removeAttribute('readonly'); // Allow editing
});

// Form Submission (Generate Scenes)
form.addEventListener('submit', async e => {
    e.preventDefault();

    const prompt = combinedPrompt.value;
    const characterFiles = document.getElementById('character-images').files;
    const locationFile = document.getElementById('location-ref').files[0];
    const styleFile = document.getElementById('style-ref').files[0];
    const numImages = parseInt(document.getElementById('num-images').value);

    if (!prompt || characterFiles.length === 0) {
        alert('Please provide a prompt and at least one character image.');
        return;
    }

    generateBtn.disabled = true;
    generateBtn.textContent = 'Generating...';

    // Mock Nano Banana API Call
    try {
        // In real app, replace with actual API fetch
        const mockResponse = await mockNanoBananaAPI(prompt, characterFiles, locationFile, styleFile, numImages);
        displayImages(mockResponse);
        output.classList.remove('hidden');
    } catch (error) {
        alert('Error generating scenes: ' + error.message);
    } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = 'Generate Scene';
    }
});

// Mock API Function (Replace with Real Nano Banana Integration)
async function mockNanoBananaAPI(prompt, characterFiles, locationFile, styleFile, numImages) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Return placeholder image URLs (in real app, API would return actual generated images)
    const images = [];
    for (let i = 0; i < numImages; i++) {
        images.push(`https://via.placeholder.com/800x600?text=Cinematic+Scene+${i+1}+-+Nano+Banana`);
    }
    return images;
}

// Display Generated Images
function displayImages(imageUrls) {
    imagesContainer.innerHTML = '';
    imageUrls.forEach(url => {
        const img = document.createElement('img');
        img.src = url;
        img.className = 'generated-image';
        img.alt = 'Generated Cinematic Scene';
        imagesContainer.appendChild(img);
    });
}