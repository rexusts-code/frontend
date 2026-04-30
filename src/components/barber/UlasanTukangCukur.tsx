import { useState } from "react";
import { StarIcon } from "@heroicons/react/24/solid";

interface Review {
  id: string;
  customerName: string;
  customerAvatar?: string;
  rating: number;
  comment: string;
  date: string;
  serviceName?: string;
}

interface BarberReviewProps {
  reviews: Review[];
  onAddReview?: () => void;
}

export function BarberReview({ reviews, onAddReview }: BarberReviewProps) {
  const [filter, setFilter] = useState<"all" | "5" | "4" | "3" | "2" | "1">(
    "all",
  );

  const filteredReviews =
    filter === "all"
      ? reviews
      : reviews.filter((r) => r.rating === parseInt(filter));

  const ratingCount = reviews.reduce(
    (acc, r) => {
      acc[r.rating] = (acc[r.rating] || 0) + 1;
      return acc;
    },
    {} as Record<number, number>,
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Ulasan Pelanggan
        </h3>
        {onAddReview && (
          <button
            onClick={onAddReview}
            className="px-4 py-2 text-sm text-white bg-blue-600 rounded-md hover:bg-blue-700"
          >
            Tulis Ulasan
          </button>
        )}
      </div>

      <div className="flex gap-2 mb-4 overflow-x-auto">
        {["all", "5", "4", "3", "2", "1"].map((rating) => (
          <button
            key={rating}
            onClick={() => setFilter(rating as typeof filter)}
            className={`px-3 py-1 text-sm rounded-full whitespace-nowrap ${
              filter === rating
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {rating === "all"
              ? "Semua"
              : `${rating}★ (${ratingCount[Number(rating)] || 0})`}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredReviews.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>Belum ada ulasan dengan filter ini</p>
          </div>
        ) : (
          filteredReviews.map((review) => (
            <div key={review.id} className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {review.customerAvatar ? (
                    <img
                      src={review.customerAvatar}
                      alt={review.customerName}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium text-sm">
                      {review.customerName.charAt(0)}
                    </div>
                  )}
                  <div>
                    <span className="font-medium text-gray-900">
                      {review.customerName}
                    </span>
                    {review.serviceName && (
                      <p className="text-xs text-gray-500">
                        {review.serviceName}
                      </p>
                    )}
                  </div>
                </div>
                <span className="text-sm text-gray-500">{review.date}</span>
              </div>

              <div className="flex items-center gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <StarIcon
                    key={star}
                    className={`w-4 h-4 ${star <= review.rating ? "text-yellow-400" : "text-gray-300"}`}
                  />
                ))}
              </div>
              <p className="text-gray-600 text-sm">{review.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
