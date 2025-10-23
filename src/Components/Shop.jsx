import React from "react";

export default function Shop({ coins, upgradeCost, multiplierCost, onUpgrade, onMultiplierUpgrade }) {
 const canUpgrade = coins >= upgradeCost;
 const canMultiply = coins >= multiplierCost;

 return (
   <div className="d-flex flex-column align-items-center mb-4">
     <button
       onClick={onUpgrade}
       disabled={!canUpgrade}
       className={`btn ${canUpgrade ? 'btn-success' : 'btn-secondary'} btn-md mb-2`}
     >
       Upgrade 💪 (Cost: {upgradeCost})
     </button>
     {!canUpgrade && <small className="text-light mb-3">Need {upgradeCost - coins} more coins!</small>}

     <button
       onClick={onMultiplierUpgrade}
       disabled={!canMultiply}
       className={`btn ${canMultiply ? 'btn-warning' : 'btn-secondary'} btn-md mb-2`}
     >
       Multiply ✨ (Cost: {multiplierCost})
     </button>
     {!canMultiply && <small className="text-light">Need {multiplierCost - coins} more coins!</small>}
   </div>
 );
}
