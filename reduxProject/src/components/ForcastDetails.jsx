// import React from "react";
// import { useSelector } from "react-redux";

// function ForcastDetails() {
//

//   return (
//     <div className="card bg-neutral text-neutral-content w-96">
//       <div className="card-body items-center text-center">
//         <h2 className="card-title">4 Days forecast</h2>
//         {forecast.map((item, index) => {
//           return <p key={index}>{item.dt_txt}</p>;
//         })}
//       </div>
//     </div>
//   );
// }

// export default ForcastDetails;

import React from "react";
import { useSelector } from "react-redux";

function ForcastDetails() {
  const { forcast, error } = useSelector((state) => {
    return state.weatherDetails;
  });
  console.log(forcast);
  if (error) {
    return <p>{error}</p>;
  }
  if (!forcast) {
    return <p>kk</p>;
  }
  return (
    <div className="card bg-neutral text-neutral-content w-96">
      <div className="card-body items-center text-center">
        <h2 className="card-title">4 Days forecast</h2>

        {forcast.map((item, index) => {
          return (
            <p key={index}>
              {item.dt_txt} - {item.main.temp}
            </p>
          );
        })}
      </div>
    </div>
  );
}

export default ForcastDetails;
