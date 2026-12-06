"use client";

export function Sil({ action, id, soru }) {
  return (
    <form
      action={action}
      onSubmit={(olay) => {
        if (!confirm(soru)) olay.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button className="sil" type="submit">
        Sil
      </button>
    </form>
  );
}
