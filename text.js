function analyzeText(){
    let text= document.getElementById("inputText").value;
        let resultDiv= document.getElementById("result");

         let trimmedText = text.trim();
         if (trimmedText === "") {
            alert("Please enter some text!");
            return;
         }

         let charCount= text.length;
         let words = trimmedText.split(/\s+/);
         let wordCount = words.length;
         let reverseText= text.split("").reverse().join("");

         resultDiv.innerHTML = `
         <p><strong>Total Characters:</strong> ${charCount}</p>
         <p><strong>Total Words:</strong> ${wordCount}</p>
         <p><strong>Reverse:</strong> ${reverseText}</p>`;
}