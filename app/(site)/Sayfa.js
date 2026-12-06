export function Sayfa({ baslik, giris, genis = false, children }) {
  return (
    <>
      <div className="sayfa-ust">
        <div className="sayfa-ust-ic">
          <h1>{baslik}</h1>
          {giris ? <p>{giris}</p> : null}
        </div>
      </div>
      <div className={genis ? "govde genis" : "govde"}>{children}</div>
    </>
  );
}
