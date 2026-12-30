# Virexa

Virexa is the website for a digital services brand I started building in 10th grade. It presents the services I wanted to offer and was one of my early website projects.

[Visit the website](https://virexa-co.vercel.app/) · [Explore the source](https://github.com/Flynntaggart26/Virexa.Co)

## About the website

The site introduces Virexa through its services, process, frequently asked questions and contact information. It supports English and Turkish, includes a mobile navigation menu and uses animated visual elements.

The contact form is currently a front-end demonstration. It displays a confirmation but does not send a message or store the submitted information. Use the email link on the site for contact.

## Run locally

Clone this repository, open a terminal in its directory and start a local server:

```sh
python -m http.server 8000
```

Visit `http://localhost:8000`. Python 3 is only needed for the local server and the optional check below. The website itself runs in the browser without a build step.

## Project structure

```text
index.html               Page structure and styles
assets/site.js           Language switching, interactions and animations
scripts/check_site.py    Checks local references and in-page anchors
LICENSE                  MIT license
```

The website loads fonts and images from external providers, so those assets require an internet connection.

## Check local references

```sh
python scripts/check_site.py
```

The check reports missing local files and in-page anchors. It does not check external URLs, accessibility or whether the contact form sends messages.

## License

The source code is available under the [MIT License](LICENSE). External fonts and images may have their own terms.
