import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <main className="about-page">
      <Link className="home-link" to="/">home</Link>

      <p className="about-copy">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. <span>I like making things, breaking things, and occasionally wondering why I made them that way.</span> Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. <span>Somewhere between pixels, prototypes, data, and a lot of coffee, I find my happy place.</span> Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. <span>I believe good design should make sense, feel right, and sometimes make you smile.</span> Aenean quam. In scelerisque sem at dolor. Maecenas mattis. Sed convallis tristique sem. Proin ut ligula vel nunc egestas porttitor. <span>Still figuring things out, still learning, still making things.</span> Nulla metus metus, ullamcorper vel, tincidunt sed, euismod in, nibh. Class aptent taciti sociosqu ad litora torquent. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. <span>I enjoy connecting dots that weren’t supposed to be connected.</span> Ut fringilla. Suspendisse potenti. Nunc feugiat mi a tellus consequat imperdiet. Vestibulum sapien. Etiam faucibus. <span>I design experiences, make sense of complexity, and occasionally get lost in the details.</span> Molestie dui. At interdum magna augue eget diam. Aenean lectus elit, fermentum non, convallis id, sagittis at, neque. Nullam mauris orci, aliquet et, iaculis et, viverra vitae, ligula. Nulla ut felis in purus aliquam imperdiet. <span>Some days it’s pixels, some days it’s spreadsheets, and most days it’s me trying to make sense of both.</span> Phasellus accumsan cursus velit. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Sed aliquam, nisi quis porttitor congue, elit erat euismod orci, ac placerat dolor lectus quis orci. <span>Anyway, thanks for scrolling this far. You’re already one of my favourite people.</span>
      </p>

      <h1 className="about-title">About me</h1>
    </main>
  );
}
