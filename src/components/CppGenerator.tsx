import { useState } from 'react';
import { Copy, Check, Terminal, Beaker, FileCode } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CppGeneratorProps {
  a: number;
  b: number;
  h: number;
}

export default function CppGenerator({ a, b, h }: CppGeneratorProps) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'program' | 'tests'>('program');

  const mainCode = `#include <iostream>
#include <cmath>
#include <iomanip>

/**
 * Formula: V = (1/2) * PI * a * b * h^2
 */

using namespace std;

// Modular function for volume calculation
double calculateParaboloidVolume(double a, double b, double h) {
    const double PI = acos(-1.0);
    if (a < 0 || b < 0 || h < 0) return 0.0; // Physical robustness
    return 0.5 * PI * a * b * pow(h, 2);
}

int main() {
    double a = ${a};
    double b = ${b};
    double h = ${h};

    double volume = calculateParaboloidVolume(a, b, h);

    cout << fixed << setprecision(4);
    cout << "------------------------------------------" << endl;
    cout << "   Elliptic Paraboloid Volume Calculator  " << endl;
    cout << "------------------------------------------" << endl;
    cout << "Parameters: a=" << a << ", b=" << b << ", h=" << h << endl;
    cout << "Resulting Volume: " << volume << " cubic units" << endl;
    cout << "------------------------------------------" << endl;

    cout << "\\nPress Enter to exit...";
    cin.get(); 
    return 0;
}
`;

  const testCode = `#include <iostream>
#include <cmath>
#include <cassert>
#include <iomanip>

using namespace std;

// Function under test
double calculateParaboloidVolume(double a, double b, double h) {
    const double PI = acos(-1.0);
    if (a < 0 || b < 0 || h < 0) return 0.0;
    return 0.5 * PI * a * b * pow(h, 2);
}

void runTests() {
    const double PI = acos(-1.0);
    const double EPSILON = 1e-6;

    cout << ">>> RUNNING UNIT TESTS <<<\\n" << endl;

    // Test 1: Standard volume check
    double r1 = calculateParaboloidVolume(2.0, 2.0, 2.0);
    assert(abs(r1 - (4.0 * PI)) < EPSILON);
    cout << "[PASS] Case 1: Standard (2, 2, 2)" << endl;

    // Test 2: Zero height
    double r2 = calculateParaboloidVolume(5.0, 5.0, 0.0);
    assert(abs(r2 - 0.0) < EPSILON);
    cout << "[PASS] Case 2: Zero Height" << endl;

    // Test 3: Zero semi-axis
    double r3 = calculateParaboloidVolume(0.0, 10.0, 5.0);
    assert(abs(r3 - 0.0) < EPSILON);
    cout << "[PASS] Case 3: Degenerate Axis (a=0)" << endl;

    // Test 4: Robustness against negative inputs
    double r4 = calculateParaboloidVolume(-2.0, 3.0, 4.0);
    assert(r4 == 0.0);
    cout << "[PASS] Case 4: Negative Parameter Handling" << endl;

    cout << "\\nSUMMARY: ALL TESTS PASSED." << endl;
}

int main() {
    runTests();
    cout << "\\nPress Enter to exit...";
    cin.get();
    return 0;
}
`;

  const currentCode = activeTab === 'program' ? mainCode : testCode;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-[#334155] pb-2">
        <div className="flex gap-4">
          <button 
            onClick={() => setActiveTab('program')}
            className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest transition-colors ${activeTab === 'program' ? 'text-[#60a5fa]' : 'text-[#94a3b8] hover:text-[#e2e8f0]'}`}
          >
            <FileCode className="w-4 h-4" />
            Main Program
          </button>
          <button 
            onClick={() => setActiveTab('tests')}
            className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest transition-colors ${activeTab === 'tests' ? 'text-[#60a5fa]' : 'text-[#94a3b8] hover:text-[#e2e8f0]'}`}
          >
            <Beaker className="w-4 h-4" />
            Unit Tests
          </button>
        </div>
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-2 px-3 py-1 text-xs font-medium text-[#60a5fa] hover:bg-[#60a5fa]/10 rounded-md transition-colors"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: -5 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 5 }}
          transition={{ duration: 0.15 }}
          className="relative group"
        >
          <pre className="p-6 bg-black border border-[#334155] text-[#e2e8f0] rounded-lg overflow-x-auto text-[13px] leading-relaxed font-mono selection:bg-[#60a5fa] selection:bg-opacity-30">
            <code className="block">
              {currentCode}
            </code>
          </pre>
        </motion.div>
      </AnimatePresence>

      <div className="mt-2 p-4 bg-[#242932] border border-[#334155] rounded-lg text-xs text-[#94a3b8]">
        <p className="font-bold text-[#e2e8f0] mb-2 uppercase tracking-tight">
          {activeTab === 'program' ? 'Deployment Steps' : 'Testing Steps'}
        </p>
        <ol className="list-decimal ml-4 space-y-2 opacity-80">
          <li>
            {activeTab === 'program' 
              ? 'Paste the code into a new Source File in Dev-C++.' 
              : 'Paste this test suite into a separate Source File to verify logic.'}
          </li>
          <li>Compile & Run (<kbd className="bg-black px-1 rounded border border-[#334155]">F11</kbd>).</li>
          {activeTab === 'tests' && <li>Results will appear in the console if all assertions pass.</li>}
        </ol>
      </div>
    </div>
  );
}
