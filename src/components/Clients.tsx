/** Clients whose marks are already on the site, with permission. The files are white, so they need a dark ground. */
const clients = [
  ['Hafaloha', 'hafaloha', 320, 102],
  ['Make-A-Wish Guam and CNMI', 'make-a-wish', 208, 58],
  ['Marianas Open', 'marianas-open', 386, 536],
  ['Cornerstone Accounting', 'cornerstone', 213, 81],
  ['Guam International Airport Authority', 'giaa', 244, 182],
  ['AIRE Services', 'aire', 312, 142],
  ['Code School of Guam', 'csg', 359, 176],
] as const;

export default function Clients() {
  return (
    <section className="clients" aria-labelledby="clients-title">
      <div className="wrap">
        <h2 id="clients-title">Built with Guam teams</h2>
        <ul>
          {clients.map(([name, file, width, height]) => (
            <li key={file} data-mark={file}><img src={`/images/clients/${file}-white.webp`} alt={name} width={width} height={height} /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
