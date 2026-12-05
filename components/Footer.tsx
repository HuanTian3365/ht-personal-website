export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="foot flat">© {year} 幻天 · huan-tian.com</div>
    </footer>
  );
}
