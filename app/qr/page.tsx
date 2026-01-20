"use client";
import { Input } from "@/components/ui/input";
import { downloadQRCodeSVG } from "@/lib/utills/qr";
import { format } from "date-fns";
import { DownloadCloudIcon } from "lucide-react";
import React, { useState } from "react";

const orderMessage = [
  "입력창에 URL을 입력한다.",
  "다운로드 버튼을 눌러 저장한다.",
];

interface QrHistory {
  title: string;
  url: string;
}

const Page = () => {
  const [data, setData] = useState<QrHistory>({ title: "", url: "" });
  const [history, setHistory] = useState<QrHistory[]>([]);

  const handleQRDownload = async () => {
    if (!data.title || !data.url) return alert("모두 입력해주세요!");
    await downloadQRCodeSVG(data.url, `${data.title}_QR`);
    setHistory((prev) => [...prev, data]);
  };

  const handleQRHistoryDownload = async (data: QrHistory) => {
    await downloadQRCodeSVG(data.url, `${data.title}_QR`);
  };

  return (
    <div className="flex flex-col gap-12 justify-center items-center py-12">
      <div className="w-200 flex flex-col ">
        <div className="text-4xl">QR 생성</div>
        <Divider />
        <div className="flex flex-col gap-2">
          {orderMessage.map((v, i) => (
            <span key={i} className="text-[#474747]">
              {i + 1}. {v}
            </span>
          ))}
        </div>
        <Divider />
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-[#696666]">File Name</span>
            <Input
              placeholder="파일명을 입력해주세요."
              value={data.title}
              onChange={(e) =>
                setData((prev) => ({ ...prev, title: e.target.value }))
              }
            />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[#696666]">URL</span>
            <Input
              placeholder="URL을 입력해주세요."
              value={data?.url}
              onChange={(e) =>
                setData((prev) => ({ ...prev, url: e.target.value }))
              }
            />
          </div>
          <button
            className="bg-(--primary) text-(--background) text-lg py-2 rounded-sm cursor-pointer"
            onClick={handleQRDownload}
          >
            다운로드
          </button>
        </div>

        <Divider />
        {/* 히스토리 */}
        <div className="flex flex-col gap-4  ">
          {history?.map((v, i) => (
            <div
              key={v.title + i}
              className="flex items-center p-2 rounded-sm border-2 border-(--border) bg-[#696666] text-(--background)"
            >
              <div className="flex-1 text-center">{v.title}</div>
              <div className="w-12 aspect-square rounded-full flex items-center justify-center cursor-pointer hover:bg-[#4d4949]">
                <DownloadCloudIcon onClick={() => handleQRHistoryDownload(v)} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Page;

const Divider = () => {
  return <div className="h-0.25 bg-[#696666] my-6" />;
};
