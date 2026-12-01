import { useEffect, useState, type MouseEvent, type RefObject } from "react";
import Button from "./Button";
import type { GachaItem } from "../types/GachaItem";
import type { PaginationLaravelMeta } from "../types/PaginationLaravelMeta";
import Pagination from "./Pagination";
import { useApi } from "../Hooks/Api";

type ItemsDialogProp = {
  ref: RefObject<HTMLDialogElement | null>;
};

export default function ItemsDialog({ ref }: ItemsDialogProp) {
  const LIMIT_PAGINATION = 5;
  const [isLoading, setIsLoading] = useState(true);
  const [items, setItems] = useState<GachaItem[]>([]);
  const [paginationMeta, setPaginationMeta] =
    useState<PaginationLaravelMeta | null>(null);

  useEffect(() => {
    handlePageChange(1);
  }, []);

  // 画面外クリックでダイアログ閉じる処理
  function handleCloseDialog(e: MouseEvent<HTMLDialogElement>) {
    if (e.target === e.currentTarget) {
      const rect = e.currentTarget.getBoundingClientRect();

      const isOutside =
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom;

      if (isOutside) {
        e.currentTarget.close();
      }
    }
  }

  // ページ変更処理
  function handlePageChange(page: number) {
    setIsLoading(true);

    useApi
      .get(`api/v1/items?page=${page}`)
      .then((response) => {
        setItems(response.data.data);
        setPaginationMeta(response.data.meta);
      })
      .catch(() => {
        console.error("アイテムの取得に失敗しました。");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }

  // アイテム一覧画面の表示
  function showItemsView() {
    if (isLoading) {
      return (
        <div className="flex  items-center justify-center h-full min-h-0 flex-col">
          <span aria-hidden="true"
          className="size-8 rounded-full border-4 border-slate-200
                   border-t-indigo-600 motion-safe:animate-spin"
          />
          <span className="mt-8 text-lg text-slate-600 font-semibold">読み込み中</span>
        </div>
      );
    }

    return (
      <div className="flex h-full min-h-0 flex-col">
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {items.length === 0 ? (
            <p className="text-sm text-slate-500 sm:col-span-2">
              まだアイテムを取得していません
            </p>
          ) : (
            items.map((item, index) => (
              <article
                key={index}
                className="rounded-lg border border-slate-200 bg-slate-50 p-4"
              >
                <p className="text-sm text-blue-600">{item.rarity}</p>
                <h3 className="mt-1 font-semibold text-slate-900">
                  {item.name}
                </h3>
              </article>
            ))
          )}
        </div>
      </div>
    );
  }

  return (
    <dialog
      onClick={handleCloseDialog}
      aria-labelledby="items-dialog-title"
      ref={ref}
      className="m-auto h-[min(36rem,80dvh)] w-[calc(100%-2rem)] max-w-lg
             overflow-hidden rounded-xl bg-white p-6 backdrop:bg-black/50"
    >
      <div className="flex h-full min-h-0 flex-col">
        <h2 id="items-dialog-title" className="shrink-0 text-xl font-bold">
          取得アイテム一覧
        </h2>

        <div className="mt-4 min-h-0 flex-1 overflow-y-auto">
          {showItemsView()}
        </div>

        <div className="shrink-0">
          {/* ページネーション */}
          {items.length > 0 &&
            paginationMeta &&
            paginationMeta.last_page > 1 && (
              <Pagination
                meta={paginationMeta}
                onPageChange={handlePageChange}
                limit={LIMIT_PAGINATION}
              />
            )}
          <div className="mt-4 flex items-center justify-center">
            <Button type="button" onClick={() => ref.current?.close()}>
              閉じる
            </Button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
