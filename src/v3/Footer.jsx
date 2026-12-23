import { SITE } from './data.js';

export default function Footer() {
  return (
    <footer className="v3-footer">
      <div className="v3-wrap">
        <p>
          &copy; {new Date().getFullYear()} {SITE.name}
        </p>
        <a href="#home">Back to top &uarr;</a>
      </div>
    </footer>
  );
}
