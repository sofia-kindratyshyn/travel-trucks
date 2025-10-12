import { Track } from "../app/types";
import BookingForm from "./BookingForm";

export function ReviewsBlock({ track }: { track: Track }) {
  return (
    <div className="w-[100%] flex gap-10">
      <div className="w-[50%]">
        <ul className="flex flex-col gap-11 max-w-[631px]">
          {track?.reviews?.map((review) => {
            return (
              <li key={review.reviewer_name}>
                <div className="flex gap-4 ">
                  <div className="flex justify-center items-center rounded-[60px] bg-[var(--badges)] w-[60px] h-[60px]">
                    <p className="font-semibold text-2xl leading-8 text-[var(--button)]">
                      {review.reviewer_name.slice(0, 1)}
                    </p>
                  </div>
                  <div>
                    <h5 className="font-medium text-[16px] leading-6 text-[var(--main)] mb-1">
                      {review.reviewer_name}
                    </h5>
                    <ul className="flex gap-1">
                      {[...Array(5)].map((_, index) => (
                        <li key={index}>
                          <svg
                            width={16}
                            height={16}
                            style={{
                              fill:
                                index < review.reviewer_rating
                                  ? "var(--rating)"
                                  : "var(--inputs)",
                            }}
                          >
                            <use href="/sprite.svg#icon-star"></use>
                          </svg>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p className="text-[16px] text-[var(--text)] font-normal leading-6 mt-4">
                  {review.comment}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="w-[50%]">
        <BookingForm />
      </div>
    </div>
  );
}

// font-family: "Inter", sans-serif;
// font-weight: 400;
// font-size: 16px;

// /* line-height: 24px; */
// line-height: 1.5;
// color: #475467;

//  reviewer_name: string;
//     reviewer_rating: number;
//     comment: string;
