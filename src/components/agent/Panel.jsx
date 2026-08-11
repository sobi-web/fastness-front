import ProgressChart from "@/components/charts/ProgressChart";
import RevenueChart from "@/components/charts/RevenueChart";

export default function Panel() {
  return (
    <>
      {/* Main Content */}
      <main className="flex-1 p-6 mt-16 lg:mt-0 overflow-auto">
        <h1 className="text-2xl font-bold text-[#1a1c20] mb-8">داشبورد مربی</h1>

        {/* Top Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <div className="bg-white rounded-xl shadow-md p-5">
            <p className="text-sm text-gray-500 mb-2">مشتریان فعال</p>
            <h2 className="text-2xl font-bold text-[#f0a500]">42</h2>
          </div>

          <div className="bg-white rounded-xl shadow-md p-5">
            <p className="text-sm text-gray-500 mb-2">درآمد ماه جاری</p>
            <h2 className="text-2xl font-bold text-[#f0a500]">
              3,450,000 تومان
            </h2>
          </div>

          <div className="bg-white rounded-xl shadow-md p-5">
            <p className="text-sm text-gray-500 mb-2">
              درخواست‌های مشاوره جدید
            </p>
            <h2 className="text-2xl font-bold text-[#1a1c20]">6</h2>
          </div>

          <div className="bg-white rounded-xl shadow-md p-5">
            <p className="text-sm text-gray-500 mb-2">
              درخواست‌های پرداخت در انتظار
            </p>
            <h2 className="text-2xl font-bold text-[#1a1c20]">3</h2>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid gap-6 lg:grid-cols-2 mb-10">
          {/* Progress Chart */}
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="font-semibold text-[#1a1c20] mb-4">
              نمودار پیشرفت کاربران
            </h3>
            <ProgressChart />
          </div>

          {/* Revenue Chart */}
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="font-semibold text-[#1a1c20] mb-4">درآمد ماهانه</h3>
            <RevenueChart />
          </div>
        </div>

        {/* Requests Table */}
        <div className="bg-white rounded-xl shadow p-6 mb-10">
          <h3 className="font-semibold text-[#1a1c20] mb-4">
            درخواست‌های تسویه در انتظار
          </h3>

          <table className="w-full text-right text-sm">
            <thead>
              <tr className="border-b border-[#eeeeee]">
                <th className="p-3">مبلغ</th>
                <th className="p-3">تاریخ</th>
                <th className="p-3">وضعیت</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#eeeeee] hover:bg-gray-50">
                <td className="p-3">450,000 تومان</td>
                <td className="p-3">1403/08/28</td>
                <td className="p-3">
                  <span className="inline-block bg-[#008060] px-3 py-1 rounded-md text-white">
                    پرداخت شده
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </>
  );
}
