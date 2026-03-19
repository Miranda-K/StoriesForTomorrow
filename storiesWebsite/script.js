console.log("External script.js loaded.");

// Array of image paths for the buttons
const images = [
    'image1.png', 'image2.png', 'image3.png', 'image4.png',
    'image5.png', 'image6.png', 'image7.png', 'image8.png',
    'image9.png', 'image10.png', 'image11.png', 'image12.png'
];

// Array of background colors for the buttons
const backgroundColors = [
    '#CFA138', '#C8D7BF', '#d898a7', '#F0E0C8',
    '#F0E0C8', '#CFA138', '#C8D7BF', '#d898a7',
    '#738454', '#F0E0C8', '#CFA138', '#C8D7BF'
];

const grid = document.querySelector('.grid');

// Function to lighten a hex color
function lightenColor(color, percent) {
    const num = parseInt(color.slice(1), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = ((num >> 8) & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return `#${(
        0x1000000 +
        (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
        (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
        (B < 255 ? (B < 1 ? 0 : B) : 255)
    )
        .toString(16)
        .slice(1)}`;
}

// Create and append buttons to the grid
images.forEach((image, index) => {
    const button = document.createElement('div');
    button.classList.add('button');
    button.style.backgroundColor = backgroundColors[index]; // Set background color

    const img = document.createElement('img');
    img.src = image;
    img.alt = `Button ${index + 1}`;

    // Make the first button a link to page1.html
    if (index === 0) {
        const link = document.createElement('a');
        link.href = 'page1.html';
        link.appendChild(img);
        button.appendChild(link);
    }
    // Make the second button a link to page2.html
    else if (index === 1) {
        const link = document.createElement('a');
        link.href = 'page2.html';
        link.appendChild(img);
        button.appendChild(link);
    }
    else if (index === 2) {
        const link = document.createElement('a');
        link.href = 'page3.html';
        link.appendChild(img);
        button.appendChild(link);
    }
    else if (index ===3) {
        const link = document.createElement('a');
        link.href = 'page4.html';
        link.appendChild(img);
        button.appendChild(link);
    }
    else if (index === 4) {
        const link = document.createElement('a');
        link.href = 'page5.html';
        link.appendChild(img);
        button.appendChild(link);
    }
    else if (index === 5) {
        const link = document.createElement('a');
        link.href = 'page6.html';
        link.appendChild(img);
        button.appendChild(link);
    }
    else if (index === 6) {
        const link = document.createElement('a');
        link.href = 'page7.html';
        link.appendChild(img);
        button.appendChild(link);
    }
    else if (index === 11) {
        const link = document.createElement('a');
        link.href = 'page12.html';
        link.appendChild(img);
        button.appendChild(link);
    }
    // For other buttons, just add the image
    else {
        button.appendChild(img);
    }

    grid.appendChild(button);

    // Add hover effect for lighter background color
    button.addEventListener('mouseenter', () => {
        const originalColor = backgroundColors[index];
        const lighterColor = lightenColor(originalColor, 20); // Lighten by 20%
        button.style.backgroundColor = lighterColor;
    });

    // Revert to original color on mouse leave
    button.addEventListener('mouseleave', () => {
        button.style.backgroundColor = backgroundColors[index];
    });
});




// document.addEventListener("DOMContentLoaded", () => {
//     console.log("DOM fully loaded and parsed.");

//         // Ensure DOM elements exist (if you prefer, wrap this in a DOMContentLoaded handler)
//         const askMoreButton = document.getElementById("ask-more");
//         const textBoxContainer = document.getElementById("text-box-container");
//         const questionInput = document.getElementById("question-input");

//         console.log({ askMoreButton, textBoxContainer, questionInput });

//         // Toggle text box visibility
//         askMoreButton.addEventListener("click", () => {
//         textBoxContainer.style.display = textBoxContainer.style.display === 'block' ? 'none' : 'block';
//         console.log("Button clicked. Text box display:", textBoxContainer.style.display);
//         });

//         // Function to fetch AI response from your proxy server
//         async function getAIResponse(question) {
//         console.log("Sending request to server with question:", question);

//         const prompt = `You are Marie Curie. Answer the following question in first person: ${question}`;

//         try {
//             const response = await fetch("http://localhost:4000/api/openai", {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify({
//                 prompt: prompt,
//                 max_tokens: 150,       // Adjust as needed
//                 model: "text-davinci-003" // Use the appropriate model
//             })
//             });

//             console.log("Response received:", response);

//             const data = await response.json();
//             console.log("AI Response:", data);

//             return data.choices?.[0]?.text?.trim() || "No response from AI.";
//         } catch (error) {
//             console.error("Error fetching AI response:", error);
//             return "Sorry, an error occurred.";
//         }
//         }

//         // Listen for the Enter key in the question input
//         questionInput.addEventListener("keydown", async (event) => {
//         if (event.key === "Enter") {
//             event.preventDefault(); // Prevent newline in textarea
//             const question = questionInput.value.trim();
//             questionInput.value = ""; // Clear the input

//             if (question) {
//             const responseContainer = document.getElementById("ai-response-container");
//             responseContainer.innerHTML = "Thinking..."; // Show a loading message

//             // Fetch the AI response
//             const answer = await getAIResponse(question);

//             // Display the response
//             responseContainer.innerHTML = `<p>${answer}</p>`;
//             }
//         }
//         });
//     });