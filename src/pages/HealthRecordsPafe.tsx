import React from "react";

export default function HealthRecordsPafe() {
  return (
    <div>
      <div>
        <div className="text-4xl">HealthRecordsPafe</div>
        <div>
          <button
            onClick={() => {
              console.log("hello");
            }}
          >
            create
          </button>
        </div>
      </div>
      <div className="flex bg-gray-200 justify-between">
        <div>Type</div>
        <div>Value</div>
        <div>Unit</div> <div>Note</div>
        <div>Actions</div>
      </div>
    </div>
  );
}
