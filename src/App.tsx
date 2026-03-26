/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { PenSquare, FileText, Download, Plus, Trash2, ChevronRight, Grid3X3, Hash } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- CƠ SỞ DỮ LIỆU CHUẨN CT 2018 (SÁCH CÁNH DIỀU) ---
const curriculumData: Record<string, Record<string, { nhanBiet: string; thongHieu: string; vanDung: string }>> = {
  "Chương VI. Một số yếu tố của xác suất": {
    "Xác suất có điều kiện": {
      nhanBiet: "- Nhận biết được khái niệm xác suất có điều kiện.",
      thongHieu: "- Tính được xác suất có điều kiện trong những trường hợp đơn giản.\n- Nhận biết được hai biến cố độc lập.",
      vanDung: "- Giải quyết được một số bài toán thực tế có sử dụng xác suất có điều kiện."
    },
    "Xác suất toàn phần": {
      nhanBiet: "- Nhận biết được công thức xác suất toàn phần.\n- Nhận biết được công thức Bayes.",
      thongHieu: "- Vận dụng được công thức xác suất toàn phần và công thức Bayes để tính toán xác suất trong các bài toán đơn giản.",
      vanDung: "- Giải quyết được một số bài toán thực tiễn gắn với công thức xác suất toàn phần và công thức Bayes."
    }
  },
  "Chương 1. Nguyên hàm, tích phân": {
    "Nguyên hàm": {
      nhanBiet: "- Nhận biết được khái niệm nguyên hàm của một hàm số.\n- Nhận biết được bảng nguyên hàm cơ bản.",
      thongHieu: "- Tính được nguyên hàm trong những trường hợp đơn giản.",
      vanDung: "- Giải quyết bài toán thực tiễn gắn với nguyên hàm."
    },
    "Tích phân": {
      nhanBiet: "- Nhận biết được khái niệm và tính chất của tích phân.",
      thongHieu: "- Tính được tích phân bằng bảng nguyên hàm và tính chất.",
      vanDung: "- Sử dụng phương pháp đổi biến, từng phần.\n- Ứng dụng tích phân giải quyết bài toán thực tế."
    }
  }
};

const defaultLevels = () => [
  { tenMucDo: 'Nhận biết', yeuCau: '', color: 'text-emerald-600', bgColor: 'bg-emerald-50', borderColor: 'border-emerald-100', qs: { nlc: '', ds: '', tln: '' } },
  { tenMucDo: 'Thông hiểu', yeuCau: '', color: 'text-amber-600', bgColor: 'bg-amber-50', borderColor: 'border-amber-100', qs: { nlc: '', ds: '', tln: '' } },
  { tenMucDo: 'Vận dụng', yeuCau: '', color: 'text-rose-600', bgColor: 'bg-rose-50', borderColor: 'border-rose-100', qs: { nlc: '', ds: '', tln: '' } }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('nhap-lieu');
  const [data, setData] = useState<any[]>([]);
  const [config, setConfig] = useState({
    totalTN: 12,
    totalDS: 4,
    totalTLN: 6,
    ratioNB: 30,
    ratioTH: 40,
    ratioVD: 30
  });
  const [showConfig, setShowConfig] = useState(false);

  // Khởi tạo 1 chương trống khi load app
  useEffect(() => {
    setData([{ tenChuong: '', noiDungs: [{ tenNoiDung: '', soTiet: '', mucDos: defaultLevels() }] }]);
  }, []);

  const themChuongMoi = () => {
    setData([...data, { tenChuong: '', noiDungs: [{ tenNoiDung: '', soTiet: '', mucDos: defaultLevels() }] }]);
  };

  const xoaChuong = (cIdx: number) => {
    const newData = data.filter((_, index) => index !== cIdx);
    setData(newData.length ? newData : [{ tenChuong: '', noiDungs: [{ tenNoiDung: '', soTiet: '', mucDos: defaultLevels() }] }]);
  };

  const themNoiDung = (chuongIndex: number) => {
    const newData = [...data];
    newData[chuongIndex].noiDungs.push({ tenNoiDung: '', soTiet: '', mucDos: defaultLevels() });
    setData(newData);
  };

  const xoaNoiDung = (chuongIndex: number, ndIndex: number) => {
    const newData = [...data];
    newData[chuongIndex].noiDungs = newData[chuongIndex].noiDungs.filter((_: any, index: number) => index !== ndIndex);
    if (newData[chuongIndex].noiDungs.length === 0) {
      newData[chuongIndex].noiDungs = [{ tenNoiDung: '', mucDos: defaultLevels() }];
    }
    setData(newData);
  };

  // HÀM XỬ LÝ LÕI: Tự động map Yêu cầu cần đạt
  const handleChonNoiDung = (chuongIndex: number, ndIndex: number, tenNoiDungSelected: string) => {
    const newData = JSON.parse(JSON.stringify(data));
    const chuong = newData[chuongIndex];
    const noiDung = chuong.noiDungs[ndIndex];
    
    noiDung.tenNoiDung = tenNoiDungSelected;

    const chuongData = curriculumData[chuong.tenChuong];
    if (chuongData && chuongData[tenNoiDungSelected]) {
      const yc = chuongData[tenNoiDungSelected];
      noiDung.mucDos[0].yeuCau = yc.nhanBiet;
      noiDung.mucDos[1].yeuCau = yc.thongHieu;
      noiDung.mucDos[2].yeuCau = yc.vanDung;
    } else {
      noiDung.mucDos.forEach((md: any) => md.yeuCau = '');
    }
    
    setData(newData);
  };

  // Cập nhật số câu hỏi
  const handleUpdateQS = (cIdx: number, nIdx: number, mIdx: number, field: string, value: string) => {
    const newData = [...data];
    newData[cIdx].noiDungs[nIdx].mucDos[mIdx].qs[field] = value;
    setData(newData);
  };

  // HÀM PHÂN BỔ TỰ ĐỘNG THEO SỐ TIẾT
  const tuDongPhanBo = () => {
    const newData = JSON.parse(JSON.stringify(data));
    let totalPeriods = 0;
    
    // Tính tổng số tiết
    newData.forEach((c: any) => {
      c.noiDungs.forEach((n: any) => {
        if (n.tenNoiDung) totalPeriods += (parseFloat(n.soTiet) || 0);
      });
    });

    if (totalPeriods === 0) {
      alert("Vui lòng nhập số tiết cho các nội dung kiến thức trước khi phân bổ!");
      return;
    }

    // Định nghĩa các loại câu hỏi và phân bổ mục tiêu
    const questionTypes = [
      { field: 'nlc', total: config.totalTN },
      { field: 'ds', total: config.totalDS },
      { field: 'tln', total: config.totalTLN }
    ];

    const ratios = [config.ratioNB / 100, config.ratioTH / 100, config.ratioVD / 100];

    // Reset dữ liệu cũ
    newData.forEach((c: any) => {
      c.noiDungs.forEach((n: any) => {
        n.mucDos.forEach((m: any) => {
          m.qs.nlc = '';
          m.qs.ds = '';
          m.qs.tln = '';
        });
      });
    });

    // Phân bổ từng loại câu hỏi theo từng mức độ
    questionTypes.forEach(type => {
      ratios.forEach((ratio, mIdx) => {
        const targetForLevel = Math.round(type.total * ratio);
        let allocated = 0;
        
        // Thu thập các nội dung hợp lệ
        const validNodes: any[] = [];
        newData.forEach((c: any, cIdx: number) => {
          c.noiDungs.forEach((n: any, nIdx: number) => {
            if (n.tenNoiDung && (parseFloat(n.soTiet) || 0) > 0) {
              validNodes.push({ cIdx, nIdx, soTiet: parseFloat(n.soTiet) });
            }
          });
        });

        if (validNodes.length === 0) return;

        // Phân bổ phần nguyên
        validNodes.forEach(node => {
          const share = Math.floor((node.soTiet / totalPeriods) * targetForLevel);
          newData[node.cIdx].noiDungs[node.nIdx].mucDos[mIdx].qs[type.field] = share > 0 ? Array.from({length: share}, (_, i) => i + 1).join(', ') : '';
          allocated += share;
        });

        // Bù trừ phần dư (Largest Remainder)
        let remaining = targetForLevel - allocated;
        if (remaining > 0) {
          const sorted = [...validNodes].sort((a, b) => {
            const remA = ((a.soTiet / totalPeriods) * targetForLevel) % 1;
            const remB = ((b.soTiet / totalPeriods) * targetForLevel) % 1;
            return remB - remA;
          });

          for (let i = 0; i < remaining && i < sorted.length; i++) {
            const node = sorted[i];
            const currentVal = newData[node.cIdx].noiDungs[node.nIdx].mucDos[mIdx].qs[type.field];
            const currentCount = currentVal ? currentVal.split(', ').length : 0;
            newData[node.cIdx].noiDungs[node.nIdx].mucDos[mIdx].qs[type.field] = Array.from({length: currentCount + 1}, (_, k) => k + 1).join(', ');
          }
        }
      });
    });

    setData(newData);
    setActiveTab('ma-tran');
  };

  const calculateRowSpan = (chuong: any) => {
    return chuong.noiDungs.reduce((total: number, nd: any) => total + nd.mucDos.length, 0);
  };

  // TỔNG HỢP DỮ LIỆU MA TRẬN
  const { chapterSummaries, grandTotalQs } = useMemo(() => {
    let grandTotalQs = 0;
    const summaries = data.map((chuong, cIdx) => {
      if (!chuong.tenChuong) return null;
      
      let chapterQs = 0;
      const contentRows = chuong.noiDungs.map((nd: any, nIdx: number) => {
        if (!nd.tenNoiDung) return null;
        
        const counts = nd.mucDos.map((md: any) => ({
          nlc: md.qs.nlc ? (md.qs.nlc.split(',').length || 0) : 0,
          ds: md.qs.ds ? (md.qs.ds.split(',').length || 0) : 0,
          tln: md.qs.tln ? (md.qs.tln.split(',').length || 0) : 0
        }));

        const rowTotal = counts.reduce((acc: number, curr: any) => acc + curr.nlc + curr.ds + curr.tln, 0);
        chapterQs += rowTotal;
        grandTotalQs += rowTotal;

        return {
          tenNoiDung: nd.tenNoiDung,
          soTiet: nd.soTiet,
          counts,
          rowTotal
        };
      }).filter(Boolean);

      return {
        tenChuong: chuong.tenChuong,
        contentRows,
        chapterQs
      };
    }).filter(Boolean);

    return { chapterSummaries: summaries, grandTotalQs };
  }, [data]);

  return (
    <div className="min-h-screen py-12 px-4 bg-[#F8FAFC] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="max-w-4xl mx-auto text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-indigo-600 font-bold tracking-[0.2em] text-[10px] uppercase mb-3">Smarter Education Tools</p>
          <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tight italic">Math Matrix <span className="text-indigo-600">Pro</span></h1>
          <div className="h-1 w-20 bg-indigo-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-slate-500 text-base max-w-lg mx-auto leading-relaxed">
            Hệ thống chuyên dụng tối ưu hóa quy trình xây dựng ma trận và đặc tả đề thi theo chuẩn chương trình GDPT 2018.
          </p>
        </motion.div>
      </header>

      {/* Tabs */}
      <div className="flex justify-center space-x-2 mb-10">
        <button 
          onClick={() => setActiveTab('nhap-lieu')} 
          className={`px-6 py-3 rounded-full font-bold text-sm flex items-center transition-all duration-300 ${activeTab === 'nhap-lieu' ? 'bg-slate-900 text-white shadow-xl shadow-slate-200 scale-105' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'}`}
        >
          <PenSquare className="w-4 h-4 mr-2" /> Nhập liệu & Cấu trúc
        </button>
        <button 
          onClick={() => setActiveTab('dac-ta')} 
          className={`px-6 py-3 rounded-full font-bold text-sm flex items-center transition-all duration-300 ${activeTab === 'dac-ta' ? 'bg-slate-900 text-white shadow-xl shadow-slate-200 scale-105' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'}`}
        >
          <FileText className="w-4 h-4 mr-2" /> Bảng Đặc tả Đề
        </button>
        <button 
          onClick={() => setActiveTab('ma-tran')} 
          className={`px-6 py-3 rounded-full font-bold text-sm flex items-center transition-all duration-300 ${activeTab === 'ma-tran' ? 'bg-slate-900 text-white shadow-xl shadow-slate-200 scale-105' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'}`}
        >
          <Grid3X3 className="w-4 h-4 mr-2" /> Ma trận Đề thi
        </button>
      </div>

      <main className="max-w-[1400px] mx-auto">
        <AnimatePresence mode="wait">
          {/* TAB 1: NHẬP LIỆU */}
          {activeTab === 'nhap-lieu' && (
            <motion.div 
              key="nhap-lieu"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-8"
            >
              <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">Cấu trúc Ma trận</h2>
                  <p className="text-slate-500 text-sm">Thiết lập các chương, nội dung và phân bổ câu hỏi.</p>
                </div>
                <button 
                  onClick={themChuongMoi} 
                  className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center"
                >
                  <Plus className="w-4 h-4 mr-2" /> Thêm Chương Mới
                </button>
              </div>
              
              {data.map((chuong, cIdx) => (
                <motion.div 
                  layout
                  key={`c-${cIdx}`} 
                  className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group"
                >
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div className="flex-1 w-full">
                      <label className="block text-[10px] font-black text-indigo-600 mb-2 uppercase tracking-widest">Chương / Chủ đề {cIdx + 1}</label>
                      <div className="flex gap-3">
                        <select 
                          className="flex-1 p-4 border-2 border-slate-100 rounded-2xl focus:border-indigo-500 outline-none bg-slate-50 font-bold text-slate-800 transition-all"
                          value={chuong.tenChuong}
                          onChange={(e) => {
                            const newData = [...data];
                            newData[cIdx].tenChuong = e.target.value;
                            newData[cIdx].noiDungs = [{ tenNoiDung: '', mucDos: defaultLevels() }];
                            setData(newData);
                          }}
                        >
                          <option value="">-- Chọn Chương / Chủ đề --</option>
                          {Object.keys(curriculumData).map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                        <button 
                          onClick={() => xoaChuong(cIdx)}
                          className="p-4 text-rose-500 hover:bg-rose-50 rounded-2xl transition-colors border-2 border-transparent hover:border-rose-100"
                          title="Xóa chương"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <AnimatePresence>
                    {chuong.tenChuong && chuong.noiDungs.map((nd: any, nIdx: number) => (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={`n-${nIdx}`} 
                        className="ml-0 md:ml-10 mt-6 p-6 bg-slate-50/50 rounded-3xl border border-slate-100 relative"
                      >
                        <div className="flex flex-col md:flex-row gap-6 items-start">
                          <div className="flex-1 w-full">
                            <div className="flex justify-between items-center mb-3">
                              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Nội dung kiến thức {nIdx + 1}</label>
                              <button 
                                onClick={() => xoaNoiDung(cIdx, nIdx)}
                                className="text-slate-400 hover:text-rose-500 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <select 
                              className="w-full p-3 border-2 border-white rounded-xl focus:border-indigo-500 outline-none bg-white shadow-sm font-semibold text-slate-700 transition-all"
                              value={nd.tenNoiDung}
                              onChange={(e) => handleChonNoiDung(cIdx, nIdx, e.target.value)}
                            >
                              <option value="">-- Chọn Nội dung cụ thể --</option>
                              {Object.keys(curriculumData[chuong.tenChuong] || {}).map(n => <option key={n} value={n}>{n}</option>)}
                            </select>
                          </div>
                          <div className="w-full md:w-32">
                            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Số tiết</label>
                            <input 
                              type="number"
                              className="w-full p-3 border-2 border-white rounded-xl focus:border-indigo-500 outline-none bg-white shadow-sm font-semibold text-slate-700 transition-all"
                              placeholder="0"
                              value={nd.soTiet || ''}
                              onChange={(e) => {
                                const newData = [...data];
                                newData[cIdx].noiDungs[nIdx].soTiet = e.target.value;
                                setData(newData);
                              }}
                            />
                          </div>
                        </div>

                        {nd.tenNoiDung && (
                          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                            {nd.mucDos.map((md: any, mIdx: number) => (
                              <div key={`m-${mIdx}`} className={`p-5 rounded-2xl border-2 ${md.borderColor} ${md.bgColor} transition-all hover:shadow-md`}>
                                <div className="flex items-center mb-4">
                                  <div className={`w-2 h-2 rounded-full mr-2 ${md.color.replace('text', 'bg')}`}></div>
                                  <p className={`font-black text-xs uppercase tracking-wider ${md.color}`}>{md.tenMucDo}</p>
                                </div>
                                <div className="space-y-4">
                                  <div className="group">
                                    <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1 ml-1">Nhiều lựa chọn</label>
                                    <input 
                                      placeholder="VD: Câu 1, 2..." 
                                      className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                      value={md.qs.nlc} 
                                      onChange={e => handleUpdateQS(cIdx, nIdx, mIdx, 'nlc', e.target.value)}
                                    />
                                  </div>
                                  <div className="group">
                                    <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1 ml-1">Đúng - Sai (ý)</label>
                                    <input 
                                      placeholder="VD: Câu 1a, 1b..." 
                                      className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                      value={md.qs.ds} 
                                      onChange={e => handleUpdateQS(cIdx, nIdx, mIdx, 'ds', e.target.value)}
                                    />
                                  </div>
                                  <div className="group">
                                    <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1 ml-1">Trả lời ngắn</label>
                                    <input 
                                      placeholder="VD: Câu 1..." 
                                      className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                      value={md.qs.tln} 
                                      onChange={e => handleUpdateQS(cIdx, nIdx, mIdx, 'tln', e.target.value)}
                                    />
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  
                  {chuong.tenChuong && (
                    <button 
                      onClick={() => themNoiDung(cIdx)} 
                      className="mt-8 ml-0 md:ml-10 px-6 py-3 border-2 border-dashed border-slate-200 text-slate-500 font-bold text-xs rounded-2xl hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50/30 transition-all flex items-center group"
                    >
                      <Plus className="w-3 h-3 mr-2 group-hover:rotate-90 transition-transform" /> Thêm nội dung kiến thức khác
                    </button>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* TAB 2: BẢNG ĐẶC TẢ */}
          {activeTab === 'dac-ta' && (
            <motion.div 
              key="dac-ta"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl overflow-hidden"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
                <div>
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight">Bảng Đặc tả Đề thi</h2>
                  <p className="text-slate-500 text-sm mt-1">Chi tiết yêu cầu cần đạt và cấu trúc phân bổ câu hỏi.</p>
                </div>
                <button className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-all flex items-center shadow-lg shadow-slate-200">
                  <Download className="w-4 h-4 mr-2" /> Xuất bản (PDF/Excel)
                </button>
              </div>

              <div className="overflow-x-auto -mx-8 px-8">
                <table className="w-full border-collapse text-sm min-w-[1000px]">
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      <th className="border border-slate-800 p-4 w-12 text-[10px] uppercase font-black" rowSpan={3}>TT</th>
                      <th className="border border-slate-800 p-4 w-56 text-[10px] uppercase font-black" rowSpan={3}>Chương / Chủ đề</th>
                      <th className="border border-slate-800 p-4 w-48 text-[10px] uppercase font-black" rowSpan={3}>Nội dung</th>
                      <th className="border border-slate-800 p-4 w-32 text-[10px] uppercase font-black" rowSpan={3}>Mức độ</th>
                      <th className="border border-slate-800 p-4 text-[10px] uppercase font-black" rowSpan={3}>Yêu cầu cần đạt</th>
                      <th className="border border-slate-800 p-2 text-[10px] uppercase font-black" colSpan={9}>Số câu hỏi theo định dạng</th>
                    </tr>
                    <tr className="bg-slate-800 text-slate-300">
                      <th className="border border-slate-700 p-2 text-[9px] uppercase font-bold" colSpan={3}>Nhiều lựa chọn</th>
                      <th className="border border-slate-700 p-2 text-[9px] uppercase font-bold" colSpan={3}>Đúng - Sai (ý)</th>
                      <th className="border border-slate-700 p-2 text-[9px] uppercase font-bold" colSpan={3}>Trả lời ngắn</th>
                    </tr>
                    <tr className="bg-slate-100 text-slate-500">
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">Biết</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">Hiểu</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">VD</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">Biết</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">Hiểu</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">VD</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">Biết</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">Hiểu</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">VD</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    {data.map((chuong, cIdx) => (
                      chuong.tenChuong && chuong.noiDungs.map((nd: any, nIdx: number) => (
                        nd.tenNoiDung && nd.mucDos.map((md: any, mIdx: number) => (
                          <tr key={`row-${cIdx}-${nIdx}-${mIdx}`} className="hover:bg-indigo-50/30 transition-colors group">
                            {nIdx === 0 && mIdx === 0 && (
                              <td className="border border-slate-200 p-4 font-black text-center bg-slate-50" rowSpan={calculateRowSpan(chuong)}>{cIdx + 1}</td>
                            )}
                            {nIdx === 0 && mIdx === 0 && (
                              <td className="border border-slate-200 p-4 font-black text-slate-900 bg-slate-50" rowSpan={calculateRowSpan(chuong)}>{chuong.tenChuong}</td>
                            )}
                            {mIdx === 0 && (
                              <td className="border border-slate-200 p-4 font-bold text-indigo-600" rowSpan={nd.mucDos.length}>{nd.tenNoiDung}</td>
                            )}
                            <td className={`border border-slate-200 p-4 text-[11px] font-black text-center uppercase tracking-tighter ${md.color}`}>
                              {md.tenMucDo}
                            </td>
                            <td className="border border-slate-200 p-4 whitespace-pre-line text-[11px] leading-relaxed text-justify text-slate-600">
                              {md.yeuCau || '---'}
                            </td>
                            {/* Multiple Choice */}
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 0 ? md.qs.nlc : ''}</td>
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 1 ? md.qs.nlc : ''}</td>
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 2 ? md.qs.nlc : ''}</td>
                            {/* Đúng Sai */}
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 0 ? md.qs.ds : ''}</td>
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 1 ? md.qs.ds : ''}</td>
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 2 ? md.qs.ds : ''}</td>
                            {/* Trả lời ngắn */}
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 0 ? md.qs.tln : ''}</td>
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 1 ? md.qs.tln : ''}</td>
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 2 ? md.qs.tln : ''}</td>
                          </tr>
                        ))
                      ))
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'ma-tran' && (
            <motion.div 
              key="ma-tran"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="space-y-6"
            >
              <div className="bg-white p-10 rounded-xl border border-slate-200 shadow-2xl relative">
                {/* Image Mockup Header */}
                <div className="text-center mb-10">
                  <h2 className="text-2xl font-black text-sky-700 tracking-wider">MA TRẬN ĐỀ KIỂM TRA MÔN TOÁN 12</h2>
                  <p className="text-slate-500 text-xs mt-2 italic font-medium">(Dành cho kỳ thi tốt nghiệp THPT và kiểm tra định kỳ)</p>
                  <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest">Thiết kế bởi: Bùi Thị Kiên</p>
                </div>

                <div className="flex flex-wrap justify-center gap-3 mb-10">
                  <button 
                    onClick={themChuongMoi}
                    className="px-5 py-2.5 bg-slate-600 text-white rounded-lg font-bold text-xs hover:bg-slate-700 transition-all flex items-center shadow-lg"
                  >
                    <Plus className="w-3.5 h-3.5 mr-2" /> Thêm Chương
                  </button>
                  <button 
                    onClick={() => setActiveTab('nhap-lieu')}
                    className="px-5 py-2.5 bg-indigo-500 text-white rounded-lg font-bold text-xs hover:bg-indigo-600 transition-all flex items-center shadow-lg"
                  >
                    <Plus className="w-3.5 h-3.5 mr-2" /> Thêm Bài Mới
                  </button>
                  <button 
                    onClick={tuDongPhanBo}
                    className="px-5 py-2.5 bg-emerald-500 text-white rounded-lg font-bold text-xs hover:bg-emerald-600 transition-all flex items-center shadow-lg"
                  >
                    <Grid3X3 className="w-3.5 h-3.5 mr-2" /> Tự Động Phân Bổ
                  </button>
                  <button className="px-5 py-2.5 bg-sky-600 text-white rounded-lg font-bold text-xs hover:bg-sky-700 transition-all flex items-center shadow-lg">
                    <Download className="w-3.5 h-3.5 mr-2" /> Xuất File Word
                  </button>
                  <button 
                    onClick={() => setShowConfig(!showConfig)}
                    className="px-5 py-2.5 bg-slate-100 text-slate-700 rounded-lg font-bold text-xs hover:bg-slate-200 transition-all flex items-center"
                  >
                    <Hash className="w-3.5 h-3.5 mr-2" /> Cấu hình
                  </button>
                </div>

                <AnimatePresence>
                  {showConfig && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mb-8 overflow-hidden bg-slate-50 p-6 rounded-xl border border-slate-200"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                          <p className="text-[10px] font-black text-sky-700 uppercase tracking-widest mb-4">Số lượng câu hỏi</p>
                          <div className="grid grid-cols-3 gap-4">
                            <div><label className="block text-[8px] font-bold text-slate-400 mb-1">PHẦN I (TN)</label><input type="number" className="w-full p-2 border rounded text-xs font-bold" value={config.totalTN} onChange={e => setConfig({...config, totalTN: parseInt(e.target.value) || 0})} /></div>
                            <div><label className="block text-[8px] font-bold text-slate-400 mb-1">PHẦN II (ĐS)</label><input type="number" className="w-full p-2 border rounded text-xs font-bold" value={config.totalDS} onChange={e => setConfig({...config, totalDS: parseInt(e.target.value) || 0})} /></div>
                            <div><label className="block text-[8px] font-bold text-slate-400 mb-1">PHẦN III (TLN)</label><input type="number" className="w-full p-2 border rounded text-xs font-bold" value={config.totalTLN} onChange={e => setConfig({...config, totalTLN: parseInt(e.target.value) || 0})} /></div>
                          </div>
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-sky-700 uppercase tracking-widest mb-4">Tỷ lệ Nhận thức</p>
                          <div className="grid grid-cols-3 gap-4">
                            <div><label className="block text-[8px] font-bold text-slate-400 mb-1">NB</label><input type="number" className="w-full p-2 border rounded text-xs font-bold" value={config.ratioNB} onChange={e => setConfig({...config, ratioNB: parseInt(e.target.value) || 0})} /></div>
                            <div><label className="block text-[8px] font-bold text-slate-400 mb-1">TH</label><input type="number" className="w-full p-2 border rounded text-xs font-bold" value={config.ratioTH} onChange={e => setConfig({...config, ratioTH: parseInt(e.target.value) || 0})} /></div>
                            <div><label className="block text-[8px] font-bold text-slate-400 mb-1">VD</label><input type="number" className="w-full p-2 border rounded text-xs font-bold" value={config.ratioVD} onChange={e => setConfig({...config, ratioVD: parseInt(e.target.value) || 0})} /></div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="overflow-x-auto border border-slate-200">
                  <table className="w-full border-collapse text-[11px] min-w-[1200px]">
                    <thead>
                      <tr className="bg-sky-50 text-slate-700">
                        <th className="border border-slate-300 px-2 py-4 w-12 font-black" rowSpan={3}>STT</th>
                        <th className="border border-slate-300 px-2 py-4 w-16 font-black" rowSpan={3}>SỐ TIẾT</th>
                        <th className="border border-slate-300 px-4 py-4 w-80 font-black" rowSpan={3}>NỘI DUNG KIẾN THỨC, ĐƠN VỊ KIẾN THỨC</th>
                        <th className="border border-slate-300 p-2 font-black bg-blue-50/50" colSpan={9}>SỐ CÂU HỎI THEO MỨC ĐỘ NHẬN THỨC</th>
                        <th className="border border-slate-300 px-2 py-4 w-20 font-black" rowSpan={3}>TỔNG SỐ CÂU</th>
                        <th className="border border-slate-300 px-2 py-4 w-20 font-black" rowSpan={3}>TỶ LỆ (%)</th>
                      </tr>
                      <tr className="text-slate-600">
                        <th className="border border-slate-300 p-1.5 font-bold bg-emerald-50/70" colSpan={3}>TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN</th>
                        <th className="border border-slate-300 p-1.5 font-bold bg-amber-50/70" colSpan={3}>TRẮC NGHIỆM ĐÚNG/SAI</th>
                        <th className="border border-slate-300 p-1.5 font-bold bg-rose-50/70" colSpan={3}>TRẢ LỜI NGẮN</th>
                      </tr>
                      <tr className="bg-slate-50 text-[10px] text-slate-400">
                        <th className="border border-slate-300 p-1 w-12 font-bold bg-emerald-50/50 text-emerald-800">NB</th>
                        <th className="border border-slate-300 p-1 w-12 font-bold bg-emerald-50/50 text-emerald-800">TH</th>
                        <th className="border border-slate-300 p-1 w-12 font-bold bg-emerald-50/50 text-emerald-800">VD</th>
                        <th className="border border-slate-300 p-1 w-12 font-bold bg-amber-50/50 text-amber-800">NB</th>
                        <th className="border border-slate-300 p-1 w-12 font-bold bg-amber-50/50 text-amber-800">TH</th>
                        <th className="border border-slate-300 p-1 w-12 font-bold bg-amber-50/50 text-amber-800">VD</th>
                        <th className="border border-slate-300 p-1 w-12 font-bold bg-rose-50/50 text-rose-800">NB</th>
                        <th className="border border-slate-300 p-1 w-12 font-bold bg-rose-50/50 text-rose-800">TH</th>
                        <th className="border border-slate-300 p-1 w-12 font-bold bg-rose-50/50 text-rose-800">VD,VDC</th>
                      </tr>
                    </thead>
                    <tbody>
                      {chapterSummaries.length > 0 ? (
                        <>
                          {chapterSummaries.map((chapter: any, cIdx: number) => (
                            <React.Fragment key={`ch-${cIdx}`}>
                              {chapter.contentRows.map((row: any, rIdx: number) => (
                                <tr key={`row-${cIdx}-${rIdx}`} className="hover:bg-slate-50 transition-colors">
                                  {rIdx === 0 && (
                                    <td className="border border-slate-200 p-3 text-center font-bold bg-white" rowSpan={chapter.contentRows.length}>{cIdx + 1}</td>
                                  )}
                                  <td className="border border-slate-200 p-3 text-center font-bold text-slate-600">{row.soTiet || 0}</td>
                                  <td className="border border-slate-200 p-3 font-semibold text-slate-800">
                                    {rIdx === 0 && <span className="text-sky-700 block text-[9px] uppercase font-black mb-1">{chapter.tenChuong}</span>}
                                    {row.tenNoiDung}
                                  </td>
                                  
                                  {/* Counts for each level */}
                                  {row.counts.map((c: any, lIdx: number) => (
                                    <React.Fragment key={`l-${lIdx}`}>
                                      <td className={`border border-slate-200 p-2 text-center font-bold ${lIdx === 0 ? 'bg-emerald-50/10' : lIdx === 1 ? 'bg-amber-50/10' : 'bg-rose-50/10'}`}>{c.nlc || ''}</td>
                                      <td className={`border border-slate-200 p-2 text-center font-bold ${lIdx === 0 ? 'bg-emerald-50/10' : lIdx === 1 ? 'bg-amber-50/10' : 'bg-rose-50/10'}`}>{c.ds || ''}</td>
                                      <td className={`border border-slate-200 p-2 text-center font-bold ${lIdx === 0 ? 'bg-emerald-50/10' : lIdx === 1 ? 'bg-amber-50/10' : 'bg-rose-50/10'}`}>{c.tln || ''}</td>
                                    </React.Fragment>
                                  ))}

                                  <td className="border border-slate-200 p-3 text-center font-black text-sky-800 bg-sky-50/20">{row.rowTotal}</td>
                                  <td className="border border-slate-200 p-3 text-center font-bold text-slate-400">
                                    {grandTotalQs > 0 ? ((row.rowTotal / grandTotalQs) * 100).toFixed(1) : 0}%
                                  </td>
                                </tr>
                              ))}
                            </React.Fragment>
                          ))}
                          {/* Tổng cộng cuối bảng */}
                          <tr className="bg-sky-50 text-slate-800 font-black uppercase text-[10px]">
                            <td className="border border-slate-300 p-3 text-center" colSpan={1}></td>
                            <td className="border border-slate-300 p-3 text-center">
                              {chapterSummaries.reduce((sum: number, ch: any) => sum + ch.contentRows.reduce((s: number, r: any) => s + (parseInt(r.soTiet) || 0), 0), 0)}
                            </td>
                            <td className="border border-slate-300 p-3 text-center">TỔNG CỘNG</td>
                            {/* Calculate column totals */}
                            {[0, 1, 2].map(lIdx => (
                              <React.Fragment key={`total-l-${lIdx}`}>
                                <td className="border border-slate-300 p-2 text-center bg-emerald-50/30">
                                  {chapterSummaries.reduce((sum: number, ch: any) => sum + ch.contentRows.reduce((s: number, r: any) => s + r.counts[lIdx].nlc, 0), 0)}
                                </td>
                                <td className="border border-slate-300 p-2 text-center bg-amber-50/30">
                                  {chapterSummaries.reduce((sum: number, ch: any) => sum + ch.contentRows.reduce((s: number, r: any) => s + r.counts[lIdx].ds, 0), 0)}
                                </td>
                                <td className="border border-slate-300 p-2 text-center bg-rose-50/30">
                                  {chapterSummaries.reduce((sum: number, ch: any) => sum + ch.contentRows.reduce((s: number, r: any) => s + r.counts[lIdx].tln, 0), 0)}
                                </td>
                              </React.Fragment>
                            ))}
                            <td className="border border-slate-300 p-3 text-center bg-sky-200">{grandTotalQs}</td>
                            <td className="border border-slate-300 p-3 text-center bg-sky-200">100%</td>
                          </tr>
                        </>
                      ) : (
                        <tr>
                          <td colSpan={15} className="text-center py-24 bg-white">
                            <div className="flex flex-col items-center justify-center">
                              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 border border-slate-200">
                                <Plus className="w-8 h-8 text-slate-300" />
                              </div>
                              <p className="text-slate-500 font-bold mb-6">Chưa có dữ liệu ma trận</p>
                              <button 
                                onClick={() => setActiveTab('nhap-lieu')}
                                className="px-10 py-3 bg-sky-600 text-white rounded-lg font-bold text-sm shadow-xl shadow-sky-100"
                              >
                                Bắt đầu bằng cách thêm chương mới
                              </button>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Legend/Summary Boxes based on Image */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                  <div className="p-6 border rounded-xl bg-white border-slate-100 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
                    <p className="text-[9px] font-black text-emerald-600 uppercase mb-3 flex items-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2"></div>
                      PHẦN I: TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN
                    </p>
                    <div className="flex flex-col items-center">
                      <p className="text-[11px] text-slate-500 mb-1">Số câu: <span className="font-bold text-slate-900">{chapterSummaries.reduce((sum, ch) => sum + ch.contentRows.reduce((s: number, r: any) => s + r.counts[0].nlc + r.counts[1].nlc + r.counts[2].nlc, 0), 0)}</span></p>
                      <p className="text-[11px] text-slate-500">Điểm: <span className="font-bold text-slate-900">{(chapterSummaries.reduce((sum, ch) => sum + ch.contentRows.reduce((s: number, r: any) => s + r.counts[0].nlc + r.counts[1].nlc + r.counts[2].nlc, 0), 0) * 0.25).toFixed(2)}</span></p>
                    </div>
                  </div>
                  <div className="p-6 border rounded-xl bg-white border-slate-100 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
                    <p className="text-[9px] font-black text-amber-600 uppercase mb-3 flex items-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-2"></div>
                      PHẦN II: TRẮC NGHIỆM ĐÚNG/SAI
                    </p>
                    <div className="flex flex-col items-center">
                      <p className="text-[11px] text-slate-500 mb-1">Số câu: <span className="font-bold text-slate-900">{chapterSummaries.reduce((sum, ch) => sum + ch.contentRows.reduce((s: number, r: any) => s + r.counts[0].ds + r.counts[1].ds + r.counts[2].ds, 0), 0)}</span></p>
                      <p className="text-[11px] text-slate-500">Điểm: <span className="font-bold text-slate-900">{(chapterSummaries.reduce((sum, ch) => sum + ch.contentRows.reduce((s: number, r: any) => s + r.counts[0].ds + r.counts[1].ds + r.counts[2].ds, 0), 0) * 1.0).toFixed(2)}</span></p>
                    </div>
                  </div>
                  <div className="p-6 border rounded-xl bg-white border-slate-100 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-rose-500"></div>
                    <p className="text-[9px] font-black text-rose-600 uppercase mb-3 flex items-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-rose-500 mr-2"></div>
                      PHẦN III: TRẢ LỜI NGẮN
                    </p>
                    <div className="flex flex-col items-center">
                      <p className="text-[11px] text-slate-500 mb-1">Số câu: <span className="font-bold text-slate-900">{chapterSummaries.reduce((sum, ch) => sum + ch.contentRows.reduce((s: number, r: any) => s + r.counts[0].tln + r.counts[1].tln + r.counts[2].tln, 0), 0)}</span></p>
                      <p className="text-[11px] text-slate-500">Điểm: <span className="font-bold text-slate-900">{(chapterSummaries.reduce((sum, ch) => sum + ch.contentRows.reduce((s: number, r: any) => s + r.counts[0].tln + r.counts[1].tln + r.counts[2].tln, 0), 0) * 0.5).toFixed(2)}</span></p>
                    </div>
                  </div>
                </div>

                <div className="mt-20 text-center border-t border-slate-100 pt-6">
                  <p className="text-[10px] text-slate-400 font-medium">App được thiết kế bởi <span className="text-sky-600 font-bold">Bùi Thị Kiên</span></p>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      <footer className="max-w-4xl mx-auto mt-20 text-center pb-12 border-t border-slate-200 pt-8">
        <p className="text-slate-400 text-[10px] uppercase font-black tracking-[0.3em]">Math Matrix Pro &copy; 2026</p>
        <p className="text-slate-400 text-[10px] mt-2 italic">Dành cho giáo viên tối ưu hóa quy trình kiểm tra đánh giá</p>
      </footer>
    </div>
  );
}
