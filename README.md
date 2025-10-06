# Stream Chat App

This is a real-time chat application built with [Next.js](https://nextjs.org), leveraging modern web technologies for seamless communication. The project demonstrates AI-powered streaming responses in a chat interface.

<img width="1919" height="927" alt="image" src="https://github.com/user-attachments/assets/d894b12d-80c8-4b1a-807b-22ec327fb3d1" />

## Overview

The Streams Chat App showcases the difference between regular and streaming responses using the Groq API with the `meta-llama/llama-4-scout-17b-16e-instruct` model. This implementation provides a clear comparison of response behaviors and performance characteristics in a real-world chat application.

## 🔄 Flowchart of Streaming

```
    User Message --> Client[Client sends POST /api/stream]
    Client --> Server[Server calls Groq API with stream:true]
    Server --> Groq[Groq API returns chunks]
    Groq --> Stream[Server streams chunks to client]
    Stream --> Decode[Client reads & decodes chunks]
    Decode --> UI[UI updates in real-time]

```

✅ This setup provides **smooth, streaming AI responses** instead of waiting for the full message.
