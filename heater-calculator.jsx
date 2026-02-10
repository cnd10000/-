import React, { useState } from 'react';
import { Flame, Droplet, Wind, ArrowLeft } from 'lucide-react';

export default function HeaterCalculator() {
  const [selectedType, setSelectedType] = useState(null);
  const [formData, setFormData] = useState({
    flowRate: '',
    flowUnit: 'kg',
    timeUnit: 'h',
    inletTemp: '',
    outletTemp: '',
    specificHeat: selectedType === 'air' ? '0.24' : '1.0',
    heatUnit: 'kcal',
    efficiency: '90'
  });

  const handleTypeSelect = (type) => {
    setSelectedType(type);
    setFormData({
      flowRate: '',
      flowUnit: 'kg',
      timeUnit: 'h',
      inletTemp: '',
      outletTemp: '',
      specificHeat: type === 'air' ? '0.24' : '1.0',
      heatUnit: 'kcal',
      efficiency: '90'
    });
  };

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const calculatePower = () => {
    const { flowRate, flowUnit, timeUnit, inletTemp, outletTemp, specificHeat, heatUnit, efficiency } = formData;
    if (!flowRate || !inletTemp || !outletTemp || !specificHeat || !efficiency) return null;
    
    let Q = parseFloat(flowRate);
    const T1 = parseFloat(inletTemp);
    const T2 = parseFloat(outletTemp);
    let Cp = parseFloat(specificHeat);
    const eff = parseFloat(efficiency) / 100; // 퍼센트를 소수로 변환
    
    // 유량을 kg/s로 변환
    // 부피 단위인 경우 밀도 적용 필요 (물: 1000 kg/m³, 공기: 1.225 kg/m³ at 15°C)
    const density = selectedType === 'air' ? 1.225 : 1000;
    
    if (flowUnit === 'm³') {
      Q = Q * density; // m³ -> kg
    } else if (flowUnit === 'L') {
      Q = Q * density / 1000; // L -> kg
    } else if (flowUnit === 'g') {
      Q = Q / 1000; // g -> kg
    }
    // kg는 그대로
    
    // 시간 단위를 초당으로 변환
    if (timeUnit === 'h') {
      Q = Q / 3600; // 시간당 -> 초당
    } else if (timeUnit === 'm') {
      Q = Q / 60; // 분당 -> 초당
    }
    
    // 비열 단위를 kJ/kg·K로 변환
    if (heatUnit === 'kcal') {
      Cp = Cp * 4.186; // kcal -> kJ
    }
    
    // P (kW) = Q × Cp × ΔT / 효율
    const power = (Q * Cp * (T2 - T1)) / eff;
    return power.toFixed(2);
  };

  const power = calculatePower();

  if (!selectedType) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Noto+Sans+KR:wght@400;700&display=swap');
          
          * {
            font-family: 'Noto Sans KR', sans-serif;
          }
          
          .title-font {
            font-family: 'Orbitron', monospace;
          }
          
          .selection-card {
            position: relative;
            overflow: hidden;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          }
          
          .selection-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
            transition: left 0.6s;
          }
          
          .selection-card:hover::before {
            left: 100%;
          }
          
          .selection-card:hover {
            transform: translateY(-8px) scale(1.02);
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
          }
          
          .glow-effect {
            animation: glow 2s ease-in-out infinite alternate;
          }
          
          @keyframes glow {
            from {
              text-shadow: 0 0 10px rgba(59, 130, 246, 0.5),
                           0 0 20px rgba(59, 130, 246, 0.3),
                           0 0 30px rgba(59, 130, 246, 0.2);
            }
            to {
              text-shadow: 0 0 20px rgba(59, 130, 246, 0.8),
                           0 0 30px rgba(59, 130, 246, 0.5),
                           0 0 40px rgba(59, 130, 246, 0.3);
            }
          }
          
          .particle-bg {
            background-image: 
              radial-gradient(circle at 20% 30%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 80% 70%, rgba(147, 51, 234, 0.1) 0%, transparent 50%);
          }
        `}</style>
        
        <div className="max-w-4xl w-full particle-bg p-8 rounded-3xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-6 shadow-lg">
              <Flame className="w-10 h-10 text-white" />
            </div>
            <h1 className="title-font text-5xl font-black text-white mb-3 glow-effect tracking-wider">
              HEATER CALC
            </h1>
            <p className="text-slate-400 text-lg font-medium">히터 용량 계산기</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Air Option */}
            <button
              onClick={() => handleTypeSelect('air')}
              className="selection-card bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-blue-500/30 rounded-2xl p-8 text-left group hover:border-blue-400"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 bg-blue-500/20 rounded-xl flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                  <Wind className="w-8 h-8 text-blue-400" />
                </div>
                <div className="w-3 h-3 rounded-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">공기 (Air)</h2>
              <p className="text-slate-400 leading-relaxed">
                공기 가열 시스템의 히터 용량을 계산합니다.
                송풍기, 건조기, 열풍기 등에 사용됩니다.
              </p>
              <div className="mt-6 text-blue-400 font-semibold flex items-center">
                선택하기
                <span className="ml-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all">→</span>
              </div>
            </button>
            
            {/* Water Option */}
            <button
              onClick={() => handleTypeSelect('water')}
              className="selection-card bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-purple-500/30 rounded-2xl p-8 text-left group hover:border-purple-400"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 bg-purple-500/20 rounded-xl flex items-center justify-center group-hover:bg-purple-500/30 transition-colors">
                  <Droplet className="w-8 h-8 text-purple-400" />
                </div>
                <div className="w-3 h-3 rounded-full bg-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">물 (액체)</h2>
              <p className="text-slate-400 leading-relaxed">
                물 또는 액체 가열 시스템의 히터 용량을 계산합니다.
                탱크 히터, 배관 가열 등에 사용됩니다.
              </p>
              <div className="mt-6 text-purple-400 font-semibold flex items-center">
                선택하기
                <span className="ml-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all">→</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Input Screen
  const isAir = selectedType === 'air';
  const themeColor = isAir ? 'blue' : 'purple';
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Noto+Sans+KR:wght@400;700&display=swap');
        
        * {
          font-family: 'Noto Sans KR', sans-serif;
        }
        
        .title-font {
          font-family: 'Orbitron', monospace;
        }
        
        /* 숫자 입력 칸 화살표 제거 */
        input[type="number"]::-webkit-inner-spin-button,
        input[type="number"]::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type="number"] {
          -moz-appearance: textfield;
        }
        
        .input-glow:focus {
          box-shadow: 0 0 0 3px ${isAir ? 'rgba(59, 130, 246, 0.3)' : 'rgba(147, 51, 234, 0.3)'};
        }
        
        .result-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }
      `}</style>
      
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => setSelectedType(null)}
          className="flex items-center text-slate-400 hover:text-white transition-colors mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">돌아가기</span>
        </button>
        
        <div className={`bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-${themeColor}-500/30 rounded-3xl p-8 shadow-2xl`}>
          <div className="flex items-center mb-8">
            <div className={`w-14 h-14 bg-${themeColor}-500/20 rounded-xl flex items-center justify-center mr-4`}>
              {isAir ? <Wind className={`w-7 h-7 text-${themeColor}-400`} /> : <Droplet className={`w-7 h-7 text-${themeColor}-400`} />}
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white">{isAir ? '공기 가열' : '물 가열'}</h2>
              <p className="text-slate-400">히터 용량 계산</p>
            </div>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-slate-300 font-semibold mb-2">
                유량 (Flow Rate)
              </label>
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <input
                    type="number"
                    value={formData.flowRate}
                    onChange={(e) => handleInputChange('flowRate', e.target.value)}
                    placeholder="0"
                    className={`w-full bg-slate-900/50 border-2 border-slate-700 text-white text-lg px-4 py-3 rounded-xl focus:outline-none input-glow transition-all`}
                  />
                </div>
                <select
                  value={formData.flowUnit}
                  onChange={(e) => handleInputChange('flowUnit', e.target.value)}
                  className="bg-slate-900/50 border-2 border-slate-700 text-white text-lg px-4 py-3 rounded-xl focus:outline-none input-glow transition-all"
                >
                  <option value="m³">루베</option>
                  <option value="L">리터(L)</option>
                  <option value="kg">kg</option>
                  <option value="g">g</option>
                </select>
                <select
                  value={formData.timeUnit}
                  onChange={(e) => handleInputChange('timeUnit', e.target.value)}
                  className="bg-slate-900/50 border-2 border-slate-700 text-white text-lg px-4 py-3 rounded-xl focus:outline-none input-glow transition-all"
                >
                  <option value="h">1시간당(h)</option>
                  <option value="m">1분당(m)</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-slate-300 font-semibold mb-2">
                온도 (Temperature)
              </label>
              <div className="flex items-center gap-3">
                <div className="flex-1 relative">
                  <input
                    type="number"
                    value={formData.inletTemp}
                    onChange={(e) => handleInputChange('inletTemp', e.target.value)}
                    placeholder="입구"
                    className="w-full bg-slate-900/50 border-2 border-slate-700 text-white text-lg px-4 py-3 rounded-xl focus:outline-none input-glow transition-all"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
                    °C
                  </span>
                </div>
                <span className="text-slate-400 text-xl font-bold">→</span>
                <div className="flex-1 relative">
                  <input
                    type="number"
                    value={formData.outletTemp}
                    onChange={(e) => handleInputChange('outletTemp', e.target.value)}
                    placeholder="출구"
                    className="w-full bg-slate-900/50 border-2 border-slate-700 text-white text-lg px-4 py-3 rounded-xl focus:outline-none input-glow transition-all"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
                    °C
                  </span>
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-slate-300 font-semibold mb-2">
                비열 (Specific Heat)
              </label>
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <input
                    type="number"
                    value={formData.specificHeat}
                    onChange={(e) => handleInputChange('specificHeat', e.target.value)}
                    placeholder="0"
                    className="w-full bg-slate-900/50 border-2 border-slate-700 text-white text-lg px-4 py-3 rounded-xl focus:outline-none input-glow transition-all"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
                    {formData.heatUnit}/kg·°C
                  </span>
                </div>
                <select
                  value={formData.heatUnit}
                  onChange={(e) => handleInputChange('heatUnit', e.target.value)}
                  className="bg-slate-900/50 border-2 border-slate-700 text-white text-lg px-4 py-3 rounded-xl focus:outline-none input-glow transition-all"
                >
                  <option value="kcal">kcal</option>
                  <option value="kJ">kJ</option>
                </select>
              </div>
              <p className="text-slate-500 text-sm mt-2">
                {isAir 
                  ? '공기: 약 0.24 kcal/kg·°C (1.005 kJ/kg·°C)' 
                  : '물: 약 1.0 kcal/kg·°C (4.186 kJ/kg·°C)'}
              </p>
            </div>
            
            <div>
              <label className="block text-slate-300 font-semibold mb-2">
                열효율 (Heat Efficiency)
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={formData.efficiency}
                  onChange={(e) => handleInputChange('efficiency', e.target.value)}
                  placeholder="90"
                  className="w-full bg-slate-900/50 border-2 border-slate-700 text-white text-lg px-4 py-3 rounded-xl focus:outline-none input-glow transition-all"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
                  %
                </span>
              </div>
              <p className="text-slate-500 text-sm mt-2">
                히터의 열효율 (일반적으로 80~95%)
              </p>
            </div>
          </div>
          
          {power !== null && (
            <div className={`mt-8 bg-gradient-to-br from-${themeColor}-500/10 to-${themeColor}-600/10 border-2 border-${themeColor}-500/30 rounded-2xl p-6`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 font-medium mb-1">필요 히터 용량</p>
                  <p className={`title-font text-4xl font-black text-${themeColor}-400 result-pulse`}>
                    {power} <span className="text-2xl">kW</span>
                  </p>
                </div>
                <Flame className={`w-12 h-12 text-${themeColor}-400`} />
              </div>
              <div className="mt-4 pt-4 border-t border-slate-700">
                <p className="text-slate-500 text-sm">
                  계산식: P = Q × Cp × ΔT
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
