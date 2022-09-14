import io from 'socket.io-client';

const chatService = io('https://chat-tts-service.herokuapp.com/');

export default chatService;