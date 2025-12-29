export default function componentText() {
  let flex = "items-center justify-center flex ";
  let flexStart = "items-start justify-start flex flex-col flex-start  ";
  let between = "justify-between";
  let Reviews = " text-[24px] font-bold ";

  return (
    <div className={`h-full w-141  ${flex}`}>
      <div className={`content ${flexStart} py-16   px-20 font-Main gap-6`}>
        <h1 className=" text-[36px] font-bold">
          Get <span className="text-textDark">insights</span> that help your
          business grow.
        </h1>
        <p
          className="text-[15px] pr-5 
"
        >
          Discover the benefits of data analytics and make better decisions
          regarding revenue, customer experience, and overall efficiency.
        </p>
        <div className={`${flex},${between} w-[354.5px ] h-13.25 gap-16`}>
          <div>
            <h2 className={`${Reviews}`}>10K+</h2>
            <span className="text-[12px] tracking-[1px]">Companies</span>
          </div>
          <div>
            <h2 className={`${Reviews}`}>314</h2>
            <span className="text-[12px] tracking-[1px]">Reviews</span>
          </div>
          <div>
            <h2 className={`${Reviews}`}>12M</h2>
            <span className="text-[12px] tracking-[1px]">Queries</span>
          </div>
        </div>
      </div>
    </div>
  );
}
