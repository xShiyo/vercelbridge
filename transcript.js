// You will need to install: npm install youtube-transcript
import { YoutubeTranscript } from 'youtube-transcript';

export default async function handler(req, res) {
    const { videoId } = req.query;

    try {
        // Fetches transcript securely on the server side
        const transcript = await YoutubeTranscript.fetchTranscript(videoId);
        
        // Combine all lines into one big string
        const fullText = transcript.map(t => t.text).join(' ');
        
        res.status(200).json({ text: fullText });
    } catch (error) {
        res.status(500).json({ error: 'Could not fetch transcript' });
    }
}