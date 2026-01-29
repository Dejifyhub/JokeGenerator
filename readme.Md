# 🥋 Chuck Norris Joke Generator

A fun, modern web application that generates random Chuck Norris jokes using the Chuck Norris API. Features a beautiful gradient design, smooth animations, and an intuitive user interface.

![Project Preview](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## ✨ Features

- **Random Joke Generation** - Fetch hilarious Chuck Norris jokes at the click of a button
- **Copy to Clipboard** - Easily share jokes with the copy button
- **Joke Counter** - Track how many jokes you've generated
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- **Beautiful UI** - Modern gradient design with smooth animations
- **Loading States** - Visual feedback while fetching jokes
- **Error Handling** - Graceful handling of network issues

## 🚀 Getting Started

### Prerequisites

No installation required! This is a standalone HTML file that runs in any modern web browser.

### Installation

1. Download or clone this repository:
```bash
git clone https://github.com/yourusername/chuck-norris-joke-generator.git
```

2. Open the `joke-generator.html` file in your web browser:
   - Double-click the file, or
   - Right-click and select "Open with" your preferred browser

That's it! The application will load and automatically fetch your first joke.

## 🎯 Usage

1. **Get a Joke**: Click the "Get New Joke" button to fetch a random Chuck Norris joke
2. **Copy Joke**: Click the "Copy Joke" button to copy the current joke to your clipboard
3. **Share**: Paste the joke anywhere you like to share the Chuck Norris wisdom!

## 🛠️ Technologies Used

- **HTML5** - Structure and content
- **CSS3** - Styling, animations, and responsive design
  - CSS Grid & Flexbox for layout
  - CSS Gradients for modern styling
  - CSS Animations for smooth transitions
- **Vanilla JavaScript** - Functionality and API integration
  - Fetch API for HTTP requests
  - Async/Await for handling promises
  - Clipboard API for copy functionality

## 🌐 API Reference

This project uses the [Chuck Norris API](https://api.chucknorris.io/):

```
Endpoint: https://api.chucknorris.io/jokes/random
Method: GET
Response: JSON object containing a random Chuck Norris joke
```

### Example Response:
```json
{
  "categories": [],
  "created_at": "2020-01-05 13:42:19.104863",
  "icon_url": "https://assets.chucknorris.host/img/avatar/chuck-norris.png",
  "id": "abc123",
  "updated_at": "2020-01-05 13:42:19.104863",
  "url": "https://api.chucknorris.io/jokes/abc123",
  "value": "Chuck Norris can divide by zero."
}
```

## 🎨 Customization

You can easily customize the appearance by modifying the CSS variables in the `<style>` section:

### Change Color Scheme:
```css
/* Primary gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Button gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Copy button gradient */
background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
```

### Adjust Font Sizes:
```css
h1 {
    font-size: 2.5em; /* Main title */
}

.joke-text {
    font-size: 1.3em; /* Joke text */
}
```

## 📱 Responsive Design

The application is fully responsive and adapts to different screen sizes:

- **Desktop**: Full-width layout with side-by-side buttons
- **Tablet**: Optimized spacing and sizing
- **Mobile**: Stacked buttons and adjusted padding for touch interactions

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 💡 Future Enhancements

Potential features to add:

- [ ] Joke categories selection
- [ ] Favorite jokes storage (localStorage)
- [ ] Social media sharing buttons
- [ ] Dark mode toggle
- [ ] Joke search functionality
- [ ] Sound effects
- [ ] Animation options

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Chuck Norris API](https://api.chucknorris.io/) for providing the free API
- Chuck Norris for being legendary
- The internet for keeping Chuck Norris jokes alive

## 📞 Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter)

Project Link: [https://github.com/yourusername/chuck-norris-joke-generator](https://github.com/yourusername/chuck-norris-joke-generator)

---

Made with ❤️ and a lot of roundhouse kicks 🥋