import type { ReactNode } from "react";
import { ChapterIcon, MicIcon, NarratedPlayIcon, ZoomIcon, BlurIcon } from "./IconButton";

// 図は飾りなので読み上げの対象から外し、意味は見出しと説明文で伝える。
function Figure({ children }: { children: ReactNode }) {
  return (
    <div aria-hidden className="flex h-28 flex-col justify-center gap-1.5 rounded-md bg-paper p-3 select-none">
      {children}
    </div>
  );
}

function RecordFigure() {
  return (
    <Figure>
      <div className="mx-auto flex h-full w-full max-w-40 flex-col rounded border border-rule bg-paper-2">
        <div className="flex items-center gap-1 border-b border-rule px-2 py-1">
          <span className="size-1.5 rounded-full bg-rule" />
          <span className="size-1.5 rounded-full bg-rule" />
          <span className="ml-auto flex items-center gap-1 font-mono text-[10px] text-danger">
            <span className="size-1.5 rounded-full bg-danger" />
            REC
          </span>
        </div>
        <div className="flex flex-1 items-end gap-2 px-3 pt-2">
          <span className="h-1/2 flex-1 bg-rule" />
          <span className="h-5/6 flex-1 bg-accent" />
          <span className="h-1/3 flex-1 bg-rule" />
          <span className="h-2/3 flex-1 bg-rule" />
        </div>
      </div>
    </Figure>
  );
}

function DraftFigure() {
  return (
    <Figure>
      {["レポートを開きます。", "今月の売上を見ます。", "金額を確かめます。"].map((text, index) => (
        <div key={text} className="flex items-center gap-2 rounded bg-paper-2 px-2 py-1 text-[11px]">
          <span className="font-mono text-accent">{index + 1}</span>
          <span className="truncate">{text}</span>
        </div>
      ))}
    </Figure>
  );
}

function FinishFigure() {
  return (
    <Figure>
      <div className="relative mx-auto flex h-full w-full max-w-40 items-end gap-2 overflow-hidden rounded border border-rule bg-paper-2 px-3">
        <span className="h-1/2 flex-1 bg-rule" />
        <span className="h-5/6 flex-1 bg-accent" />
        <span className="h-2/3 flex-1 bg-rule" />
        <span className="absolute inset-x-2 bottom-2 rounded bg-paper/90 px-1 py-0.5 text-center text-[11px]">
          今月の売上を見ます。
        </span>
      </div>
    </Figure>
  );
}

const STEPS = [
  {
    title: "録画する",
    text: "説明したい操作を、いつもどおりに行って録画します。手元の動画も使えます。",
    figure: <RecordFigure />,
  },
  {
    title: "AI が下書きする",
    text: "「AI で手順を作成」を押すと、操作を手順に分け、説明文を付けます。",
    figure: <DraftFigure />,
  },
  {
    title: "文章を直して書き出す",
    text: "説明文を確認して直せば、字幕付きの説明動画として書き出せます。",
    figure: <FinishFigure />,
  },
];

export function StartSteps() {
  return (
    <section aria-labelledby="start-steps" className="flex flex-col gap-3">
      <h2 id="start-steps" className="text-sm font-semibold">
        動画ができるまで
      </h2>
      <ol className="grid gap-3 md:grid-cols-3">
        {STEPS.map(({ title, text, figure }, index) => (
          <li key={title} className="flex flex-col gap-2 rounded-lg bg-paper-2 p-3">
            {figure}
            <h3 className="font-medium">
              <span className="mr-2 font-mono text-accent">{index + 1}</span>
              {title}
            </h3>
            <p className="text-sm leading-6 text-ink-2">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

const FEATURES = [
  { icon: ZoomIcon, title: "ズーム", text: "見せたい部分を大きく映す" },
  { icon: BlurIcon, title: "モザイクと黒塗り", text: "機密情報を隠して書き出す" },
  { icon: NarratedPlayIcon, title: "ナレーション", text: "説明文を音声で読み上げる" },
  { icon: ChapterIcon, title: "チャプター画面", text: "区切りに見出しを差し込む" },
  { icon: MicIcon, title: "言葉で編集", text: "声や文字の指示で直す" },
];

export function StartFeatures() {
  return (
    <section aria-labelledby="start-features" className="flex flex-col gap-3">
      <h2 id="start-features" className="text-sm font-semibold">
        編集画面でできること
      </h2>
      <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-start gap-3 text-sm">
            <Icon className="mt-0.5 size-4 shrink-0 text-accent" />
            <div>
              <p className="font-medium">{title}</p>
              <p className="text-ink-2">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
