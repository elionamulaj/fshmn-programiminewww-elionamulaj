import React from "react";

export default function ActivityCard({ activity }) {
  return (
    <article className="card">
      <p className="muted">{activity.category}</p>
      <h2>{activity.title}</h2>
      <p>Çmimi: {activity.price === 0 ? "Falas" : `${activity.price} €`}</p>
      <p className={activity.places === 0 ? "error" : "success"}>
        {activity.places === 0 ? "Nuk ka vende të lira" : `Vende të lira: ${activity.places}`}
      </p>
    </article>
  );
}
