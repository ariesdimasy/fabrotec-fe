export function limitWords(text: string, maxWords: number) {
    // Handle empty or invalid inputs
    if (!text || maxWords <= 0) {
        return "";
    }

    // Split the string into an array of words based on spaces
    const words = text.split(' ');

    // If the number of words is already less than or equal to the limit, return the original text
    if (words.length <= maxWords) {
        return text;
    }

    // Take only the first 'maxWords' words
    const limitedWords = words.slice(0, maxWords);

    // Join the limited words back into a string
    return limitedWords.join(' ') + ' ... ';
}