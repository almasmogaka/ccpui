import React from "react";

const ShowOverlay: React.FC<any> = () => {
  return (
    <div className="border-none rounded-md p-4 max-w-sm mx-auto">
      <div className="animate-pulse space-x-4 h-screen flex items-center">
        {/* <div className="rounded-full bg-slate-200 h-10 w-10"></div> */}
        <div className="flex-1 space-y-6 py-1">
          <div className="h-2 bg-slate-200 rounded"></div>
          <div className="h-2 bg-slate-200 rounded"></div>
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-4">
              <div className="h-2 bg-slate-200 rounded col-span-2"></div>
              <div className="h-2 bg-slate-200 rounded"></div>
              <div className="h-2 bg-slate-200 rounded col-span-1"></div>
              <div className="h-2 bg-slate-200 rounded col-span-2"></div>
              <div className="h-2 bg-slate-200 rounded"></div>
              <div className="h-2 bg-slate-200 rounded"></div>
              <div className="h-2 bg-slate-200 rounded"></div>
              <div className="h-2 bg-slate-200 rounded col-span-1"></div>
            </div>
            <div className="h-2 bg-slate-200 rounded"></div>
          </div>
        </div>
      </div>
    </div>
    // <div
    //   className={"fixed inset-0 flex items-center justify-center z-50 opacity-100 pointer-events-none"}
    // >
    //   <div
    //     className="absolute inset-0 bg-black opacity-75"
    //   ></div>
    //   <div className="z-10 bg-white p-6 rounded-lg shadow-lg">
    //     <div className="text-center">
    //       Loading...
    //     </div>
    //   </div>
    // </div>
  );
};

export default ShowOverlay;
