export default function BookingForm() {
  return (
    <form className="flex flex-col bg-white border border-gray-200 rounded-xl pt-11 pb-11 pl-[52px] pr-[52px] shadow-sm gap-6">
      <div>
        <h2 className="text-[20px] font-semibold text-[var(--main)] leading-6 mb-2">
          Book your campervan now
        </h2>
        <p className="text-[16px] font-normal text-[var(--gray)] leading-6">
          Stay connected! We are always ready to help you.
        </p>
      </div>

      <div className="flex flex-col gap-3.5">
        <input
          type="text"
          placeholder="Name*"
          required
          className="bg-[var(--inputs)] rounded-lg px-4 py-3 outline-none placeholder-[var(--gray)] focus:ring-2 focus:ring-[#E44848]"
        />
        <input
          type="email"
          placeholder="Email*"
          required
          className="bg-[var(--inputs)] rounded-lg px-4 py-3 outline-none placeholder-[var(--gray)] focus:ring-2 focus:ring-[#E44848]"
        />
        <input
          type="text"
          placeholder="Booking date*"
          onFocus={(e) => (e.target.type = "date")}
          onBlur={(e) => !e.target.value && (e.target.type = "text")}
          className="bg-[var(--inputs)] rounded-lg px-4 py-3 outline-none text-[var(--gray)] placeholder-[var(--gray)] focus:ring focus:ring-[#E44848]"
        />

        <textarea
          placeholder="Comment"
          rows={4}
          className="bg-[var(--inputs)] rounded-lg px-4 py-3 outline-none resize-none placeholder-[var(--gray)] focus:ring focus:ring-[#E44848]"
        />
      </div>

      <button
        className={
          "bg-[var(--button)] hover:bg-[var(--button-hover)] w-[166px] text-[16px] text-white font-[500] pt-4 pb-4 rounded-[200px] tracking-[-0.01em] self-center main-animation"
        }
      >
        Send
      </button>
    </form>
  );
}

// font-family: "Inter", sans-serif;
// font-weight: 400;
// font-size: 16px;

// /* line-height: 24px; */
// line-height: 1.5;
// color: #6c717b;
