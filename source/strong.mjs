// Markdown closing delimiters must follow the text, before any trailing line breaks.
export default {
	filter: ['strong', 'b'],
	replacement(content, node, options) {
		const text = content.trimEnd();
		if (!text) {
			return '';
		}

		const {strongDelimiter} = options;
		return strongDelimiter + text + strongDelimiter + content.slice(text.length);
	}
};
