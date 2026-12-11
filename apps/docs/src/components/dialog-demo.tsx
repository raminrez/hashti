"use client";

import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Theme,
} from "@hashti/react";

export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger>Open project details</DialogTrigger>
      <DialogBackdrop />
      <DialogContent>
        <DialogTitle>Project details</DialogTitle>
        <DialogDescription>
          Review the details before continuing.
        </DialogDescription>
        <DialogClose>Close</DialogClose>
      </DialogContent>
    </Dialog>
  );
}

const projectDetails = [
  "دسترسی اعضای پروژه را مرور کنید. مدیران می‌توانند اعضای جدید دعوت کنند و نقش‌های موجود را تغییر دهند.",
  "گزارش پروژه با شناسه Build-01 آماده است. گزارش شامل تغییرات دسترسی و تاریخ آخرین بازبینی است.",
  "اعضایی که نقش مشاهده‌گر دارند می‌توانند گزارش‌ها را بخوانند و فایل‌ها را دریافت کنند.",
  "برای پرسش درباره تغییرات این پروژه به نشانی support@example.com پیام بفرستید.",
  "تغییرات نقش در گزارش فعالیت پروژه ثبت می‌شود. مالک پروژه می‌تواند این گزارش را صادر کند.",
  "اگر همکاری به پروژه دیگری منتقل شده است، دسترسی او را در فهرست اعضا بررسی کنید.",
  "پیش از ارسال گزارش، مطمئن شوید که نام اعضا، تاریخ بازبینی و شناسه پروژه درست است.",
];

export function DialogScrollDemo() {
  return (
    <Theme lang="fa" dir="rtl" theme="system" className="flex flex-wrap gap-2">
      {[false, true].map((pinActions) => {
        const descriptionId = pinActions
          ? "dialog-body-help"
          : "dialog-panel-help";
        return (
          <Dialog key={descriptionId}>
            <DialogTrigger>
              {pinActions ? "پیمایش متن پنجره" : "پیمایش کل پنجره"}
            </DialogTrigger>
            <DialogBackdrop />
            <DialogContent
              initialFocus="content"
              aria-describedby={descriptionId}
            >
              <DialogTitle>جزئیات دسترسی پروژه</DialogTitle>
              <DialogDescription id={descriptionId}>
                پیش از ادامه، جزئیات دسترسی را مرور کنید.
              </DialogDescription>
              <div
                className={
                  pinActions
                    ? "min-h-0 overflow-auto overscroll-contain [overflow-wrap:anywhere]"
                    : "shrink-0 [overflow-wrap:anywhere]"
                }
                tabIndex={pinActions ? 0 : undefined}
                role={pinActions ? "region" : undefined}
                aria-label={pinActions ? "جزئیات دسترسی اعضا" : undefined}
              >
                <ul className="m-0 grid list-none gap-3 p-0 text-sm">
                  {projectDetails.map((item) => (
                    <li key={item} dir="auto">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <DialogClose>بستن پنجره</DialogClose>
            </DialogContent>
          </Dialog>
        );
      })}
    </Theme>
  );
}
