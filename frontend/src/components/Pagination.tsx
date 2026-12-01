import type { PaginationLaravelMeta } from "../types/PaginationLaravelMeta";

type PaginationProp = {
  meta: PaginationLaravelMeta;
  limit: number;
  onPageChange: (page: number) => void;
};

/// ページネーションコンポーネント。
export default function Pagination({
  meta,
  limit,
  onPageChange,
}: PaginationProp) {
  const currentPage = meta.current_page;
  const lastPage = meta.last_page;

  const buttonClass =
    "inline-flex h-10 min-w-10 items-center justify-center rounded-lg " +
    "border px-3 text-sm font-medium transition-colors " +
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600";

  const normalClass =
    "border-slate-200 bg-white text-slate-700 hover:bg-slate-100 " +
    "disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white";

  const selectedClass = "border-indigo-600 bg-indigo-600 text-white";

  // ページネーションボタン生成処理
  function createPaginationButtons() {
    const slidingWindows = [];
    let maxCount = lastPage;    // 最大ページ数
    let limitCount = limit;     // 表示制限ページ数。1以上は確定
    let pageN = 1;              // カレントページからのnページ差分。

    // カレントページを中心としたページ枠を生成
    slidingWindows.push(currentPage);
    maxCount -= 1;
    limitCount -= 1;

    while (maxCount > 0 && limitCount > 0) {
      const next = currentPage + pageN;
      const prev = currentPage - pageN;

      // カレントページより+nページ先を追加
      if (next <= lastPage) {
        slidingWindows.push(next);
        maxCount -= 1;
        limitCount -= 1;
        if(maxCount <= 0 || limitCount <= 0){
            break;
        }
      }

      // カレントページより-nページ前を追加
      if (prev >= 1) {
        slidingWindows.push(prev);
        maxCount -= 1;
        limitCount -= 1;
      }

      pageN += 1;
    }

    //ページ枠を元にページ昇順にボタンを生成する
    return slidingWindows
      .sort((a, b) => a - b)
      .map((page) => {
        // 現在ページは選択色とし、クリック不可とする
        const isCurrent = page === currentPage;

        return (
          <button
            type="button"
            key={page}
            onClick={() => onPageChange(page)}
            disabled={isCurrent}
            className={`${buttonClass} ${isCurrent ? selectedClass : normalClass}`}
          >
            {page}
          </button>
        );
      });
  }

  return (
    <nav
      aria-label="pagination"
      className="mt-6 flex flex-wrap items-center justify-center gap-1"
    >
      <button
        type="button"
        key="first"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(1)}
        className={`${buttonClass} ${normalClass}`}
      >
        {"<<"}
      </button>

      <button
        type="button"
        key="prev"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        className={`${buttonClass} ${normalClass}`}
      >
        {"<"}
      </button>

      {/* ページネーションボタン生成 */}
      {createPaginationButtons()}

      <button
        type="button"
        key="next"
        disabled={currentPage === lastPage}
        onClick={() => onPageChange(currentPage + 1)}
        className={`${buttonClass} ${normalClass}`}
      >
        {">"}
      </button>

      <button
        type="button"
        key="last"
        disabled={currentPage === lastPage}
        onClick={() => onPageChange(lastPage)}
        className={`${buttonClass} ${normalClass}`}
      >
        {">>"}
      </button>
    </nav>
  );
}
