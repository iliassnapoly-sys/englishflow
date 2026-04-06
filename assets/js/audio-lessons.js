document.addEventListener('DOMContentLoaded', function () {
	if (!('speechSynthesis' in window))
		return;

	const synth = window.speechSynthesis;
	let activeButton = null;

	const pickEnglishVoice = () => {
		const voices = synth.getVoices();
		return voices.find((voice) => /^en(-|_)/i.test(voice.lang)) || voices[0] || null;
	};

	const stopSpeaking = () => {
		synth.cancel();
		if (activeButton) {
			activeButton.textContent = 'Listen';
			activeButton.classList.remove('is-playing');
			activeButton = null;
		}
	};

	const attachSpeakButton = (item) => {
		const paragraph = item.querySelector('p');
		if (!paragraph)
			return;

		const speechText = paragraph.innerText.replace(/\s+/g, ' ').trim();

		if (!speechText)
			return;

		const button = document.createElement('button');
		button.type = 'button';
		button.className = 'speak-button';
		button.textContent = 'Listen';

		button.addEventListener('click', function () {
			if (activeButton === button) {
				stopSpeaking();
				return;
			}

			stopSpeaking();

			const utterance = new SpeechSynthesisUtterance(speechText);
			const englishVoice = pickEnglishVoice();

			if (englishVoice)
				utterance.voice = englishVoice;

			utterance.lang = englishVoice ? englishVoice.lang : 'en-US';
			utterance.rate = 0.92;
			utterance.pitch = 1;

			utterance.onend = stopSpeaking;
			utterance.onerror = stopSpeaking;

			activeButton = button;
			button.textContent = 'Stop';
			button.classList.add('is-playing');
			synth.speak(utterance);
		});

		item.appendChild(button);
	};

	document.querySelectorAll('.lesson-item').forEach(attachSpeakButton);

	if (typeof synth.onvoiceschanged !== 'undefined')
		synth.onvoiceschanged = pickEnglishVoice;
});
