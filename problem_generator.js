class ProblemGenerator {
    static rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
    static gcd(a, b) { return b === 0 ? a : this.gcd(b, a % b); }
    static shuffle(a) { for (let i = a.length - 1; i > 0; i--) { let j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; }

    static getTopics(grade, isChallenge) {
        if (grade === 7) return [{ id: 'extra', name: '応用問題 (全部)' }];
        if (isChallenge) return [{ id: 'word', name: '文章題' }];
        switch (grade) {
            case 1: return [
                { id: 'calc', name: 'たし・ひき' }, { id: 'carry', name: 'くりあがり' }, { id: 'borrow', name: 'くりさがり' },
                { id: 'large', name: 'おおきな数' }, { id: 'clock', name: 'とけい' }, { id: 'shape', name: 'かたち' }
            ];
            case 2: return [
                { id: 'cal2', name: 'ひっさん' }, { id: 'mul2', name: '九九' }, { id: 'len2', name: '長さ(mm/cm)' },
                { id: 'vol2', name: '水のかさ(L/dL)' }, { id: 'time2', name: '時間と時こく' }, { id: 'shape2', name: '三角形と四角形' },
                { id: 'num2', name: '10000までの数' }
            ];
            case 3: return [
                { id: 'div3', name: 'わり算' }, { id: 'rem3', name: 'あまりのあるわり算' }, { id: 'mul3', name: '2けた×1けた' },
                { id: 'dec3', name: '小数' }, { id: 'weight3', name: '重さ(g/kg)' }, { id: 'circle3', name: '円と球' },
                { id: 'large3', name: '万・億' }
            ];
            case 4: return [
                { id: 'div4', name: '2けたでわるわり算' }, { id: 'dec4', name: '小数のしくみ' }, { id: 'frac4', name: '分数' },
                { id: 'expr4', name: '計算のきまり' }, { id: 'area4', name: '面積' }, { id: 'angle4', name: '角度' },
                { id: 'cube4', name: '直方体と立方体' }, { id: 'round4', name: 'がい数' }
            ];
            case 5: return [
                { id: 'dec5', name: '小数×÷小数' }, { id: 'frac5', name: '分数のたしひき' }, { id: 'vol5', name: '体積' },
                { id: 'area5', name: '三角形・四角形の面積' }, { id: 'avg5', name: '平均' }, { id: 'ratio5', name: '割合(%)' },
                { id: 'speed5', name: '速さ' }, { id: 'poly5', name: '多角形' }
            ];
            case 6: return [
                { id: 'frac6', name: '分数×÷分数' }, { id: 'vol6', name: '円の面積・体積' }, { id: 'ratio6', name: '比' },
                { id: 'sym6', name: '対称' }, { id: 'prop6', name: '比例・反比例' }, { id: 'data6', name: 'データの活用' }
            ];
            default: return [];
        }
    }

    static generate(grade, isChallenge, selectedTopics) {
        if (grade === 7) return this.generateAdvanced();
        let availableTopics = this.getTopics(grade, isChallenge).filter(t => selectedTopics.includes(t.id));
        if (availableTopics.length === 0) availableTopics = this.getTopics(grade, isChallenge);
        const topic = availableTopics[Math.floor(Math.random() * availableTopics.length)];

        if (isChallenge && topic.id === 'word') return this.generateWord(grade);

        try {
            switch (grade) {
                // G1
                case 1:
                    if (topic.id === 'clock') return this.genClock(1);
                    if (topic.id === 'carry') return this.genCarry1();
                    if (topic.id === 'borrow') return this.genBorrow1();
                    if (topic.id === 'large') return this.genLarge1();
                    if (topic.id === 'shape') return this.genShape1();
                    return this.genCalc1();
                // G2
                case 2:
                    if (topic.id === 'cal2') return this.genVerticalAdd2();
                    if (topic.id === 'mul2') return this.genMul2();
                    if (topic.id === 'len2') return this.genLength2();
                    if (topic.id === 'vol2') return this.genVol2();
                    if (topic.id === 'time2') return this.genTime2();
                    if (topic.id === 'shape2') return this.genShape2();
                    if (topic.id === 'num2') return this.genNum2();
                    return this.genCalc2();
                // G3
                case 3:
                    if (topic.id === 'div3') return this.genDivSimple3();
                    if (topic.id === 'rem3') return this.genDivRemain3();
                    if (topic.id === 'mul3') return this.genMul3();
                    if (topic.id === 'dec3') return this.genDec3();
                    if (topic.id === 'weight3') return this.genWeight3();
                    if (topic.id === 'circle3') return this.genCircle3();
                    if (topic.id === 'large3') return this.genLarge3();
                    return this.genDivSimple3();
                // G4
                case 4:
                    if (topic.id === 'div4') return this.genDivLarge4();
                    if (topic.id === 'dec4') return this.genDec4();
                    if (topic.id === 'frac4') return this.genFrac4();
                    if (topic.id === 'expr4') return this.genExpr4();
                    if (topic.id === 'area4') return this.genGeo4();
                    if (topic.id === 'angle4') return this.genAngle4();
                    if (topic.id === 'cube4') return this.genCube4();
                    if (topic.id === 'round4') return this.genRound4();
                    return this.genDivLarge4();
                // G5
                case 5:
                    if (topic.id === 'dec5') return this.genDec5();
                    if (topic.id === 'frac5') return this.genFracAddSub5();
                    if (topic.id === 'vol5') return this.genVol5();
                    if (topic.id === 'area5') return this.genArea5();
                    if (topic.id === 'avg5') return this.genAvg5();
                    if (topic.id === 'ratio5') return this.genRatio5();
                    if (topic.id === 'speed5') return this.genSpeed5();
                    if (topic.id === 'poly5') return this.genPoly5();
                    return this.genRatio5();
                // G6
                case 6:
                    if (topic.id === 'frac6') return this.genFracMulDiv6();
                    if (topic.id === 'vol6') return this.genVol6();
                    if (topic.id === 'ratio6') return this.genRatio6(); // Legacy name
                    if (topic.id === 'sym6') return this.genSym6();
                    if (topic.id === 'prop6') return this.genProp6();
                    if (topic.id === 'data6') return this.genData6();
                    return this.genFracMulDiv6();
                default: return this.genCalc1();
            }
        } catch (e) { console.error(e); return this.genCalc1(); }
    }

    // --- G1 Generators ---
    // --- G1 Generators ---
    static genCalc1() { const p = GRADE1_PROBLEMS[this.rand(0, 49)]; return { text: p.q, answer: p.a, type: 'math' }; }
    static genCarry1() { const p = GRADE1_PROBLEMS[this.rand(50, 74)]; return { text: p.q, answer: p.a, type: 'math' }; }
    static genBorrow1() { const p = GRADE1_PROBLEMS[this.rand(75, 99)]; return { text: p.q, answer: p.a, type: 'math' }; }
    static genLarge1() { const p = GRADE1_PROBLEMS[this.rand(50, 99)]; return { text: p.q, answer: p.a, type: 'math' }; }
    static genShape1() {
        const q = Math.random() < 0.5 ? 'さんかく' : 'しかく';
        const isTri = q === 'さんかく';
        return { text: `${q} は どっち？`, answer: isTri ? '△' : '□', type: 'choice', choices: this.shuffle(['△', '□', '○', '☆']) };
    }

    // --- G2 Generators ---
    static genCalc2() { let a = this.rand(2, 9), b = this.rand(2, 9); return { text: `${a}×${b}=?`, answer: a * b, type: 'math' }; } // Default
    static genMul2() { let a = this.rand(1, 9), b = this.rand(1, 9); return { text: `${a}×${b}=?`, answer: a * b, type: 'math' }; }
    static genVerticalAdd2() { const v1 = this.rand(10, 80), v2 = this.rand(10, 99 - v1); return { text: 'ひっさん', html: `<table class="vertical-calc"><tr><td></td><td>${Math.floor(v1 / 10)}</td><td>${v1 % 10}</td></tr><tr><td>+</td><td>${Math.floor(v2 / 10)}</td><td>${v2 % 10}</td></tr><tr class="line"><td colspan="3"></td></tr></table>`, answer: v1 + v2, type: 'math' }; }
    static genLength2() {
        const type = this.rand(0, 4);
        if (type === 0) return this.genLengthAdd2();
        if (type === 1) return this.genLengthSub2();
        if (type === 2) return this.genLengthMixed2();
        if (type === 3) return this.genLengthMeter2();
        return this.genLengthConv2();
    }
    static genLengthConv2() { let c = this.rand(1, 10), m = this.rand(1, 9); return { text: `${c}cm ${m}mm = □mm`, answer: c * 10 + m, type: 'math' }; } // Legacy
    static genLengthAdd2() {
        // cm mm addition (no carry)
        // 2cm 3mm + 4cm = 6cm 3mm OR 4mm + 5mm = 9mm
        const subtype = this.rand(0, 2);
        if (subtype === 0) { // mm + mm
            let m1 = this.rand(1, 5), m2 = this.rand(1, 9 - m1);
            return { text: `${m1}mm + ${m2}mm = ?`, answer: `${m1 + m2}mm`, type: 'math-unit' };
        } else if (subtype === 1) { // cm + cm
            let c1 = this.rand(1, 10), c2 = this.rand(1, 10);
            return { text: `${c1}cm + ${c2}cm = ?`, answer: `${c1 + c2}cm`, type: 'math-unit' };
        } else { // cm mm + cm mm
            let c1 = this.rand(1, 10), m1 = this.rand(1, 4);
            let c2 = this.rand(1, 10), m2 = this.rand(1, 4);
            // Ocassionally omit parts
            if (Math.random() < 0.3) m2 = 0;
            if (Math.random() < 0.3) c2 = 0;
            if (c2 === 0 && m2 === 0) m2 = 1; // Ensure not adding 0

            let qText = `${c1}cm${m1 > 0 ? ' ' + m1 + 'mm' : ''} + ${c2 > 0 ? c2 + 'cm' : ''}${m2 > 0 ? ' ' + m2 + 'mm' : ''} = ?`;
            let totalC = c1 + c2, totalM = m1 + m2;
            return { text: qText, answer: `${totalC > 0 ? totalC + 'cm' : ''}${totalM > 0 ? totalM + 'mm' : ''}`, type: 'math-unit' };
        }
    }
    static genLengthSub2() {
        // cm mm subtraction (no borrow)
        const subtype = this.rand(0, 2);
        if (subtype === 0) { // mm - mm
            let m1 = this.rand(5, 9), m2 = this.rand(1, m1);
            return { text: `${m1}mm - ${m2}mm = ?`, answer: `${m1 - m2}mm`, type: 'math-unit' };
        } else { // cm mm - cm mm
            let c1 = this.rand(5, 20), m1 = this.rand(5, 9);
            let c2 = this.rand(1, c1), m2 = this.rand(1, m1);
            // Ocassionally omit parts
            if (Math.random() < 0.3) m2 = 0;
            if (Math.random() < 0.3) c2 = 0;
            if (c2 === 0 && m2 === 0) m2 = 1;

            let qText = `${c1}cm ${m1}mm - ${c2 > 0 ? c2 + 'cm' : ''}${m2 > 0 ? ' ' + m2 + 'mm' : ''} = ?`;
            let totalC = c1 - c2, totalM = m1 - m2;
            let ans = '';
            if (totalC > 0) ans += totalC + 'cm';
            if (totalM > 0) ans += totalM + 'mm';
            if (ans === '') ans = '0mm'; // Should not happen with current logic but safe
            return { text: qText, answer: ans, type: 'math-unit' };
        }
    }
    static genLengthMixed2() {
        // Carry/Borrow
        const isAdd = Math.random() < 0.5;
        if (isAdd) {
            // Carry: mm sum >= 10
            let m1 = this.rand(5, 9), m2 = this.rand(10 - m1, 9); // sum 10 to 18
            let c1 = this.rand(1, 10), c2 = this.rand(1, 10);

            // Format: A cm B mm + C cm D mm 
            // OR A mm + B mm = C cm D mm
            if (Math.random() < 0.3) {
                return { text: `${m1}mm + ${m2}mm = ?`, answer: `1cm${(m1 + m2) - 10 > 0 ? (m1 + m2) - 10 + 'mm' : ''}`, type: 'math-unit' };
            }

            let qText = `${c1}cm ${m1}mm + ${c2}cm ${m2}mm = ?`;
            let totalM = m1 + m2;
            let totalC = c1 + c2 + Math.floor(totalM / 10);
            let remM = totalM % 10;
            return { text: qText, answer: `${totalC}cm${remM > 0 ? remM + 'mm' : ''}`, type: 'math-unit' };
        } else {
            // Borrow: m1 < m2
            let c1 = this.rand(2, 10), m1 = this.rand(0, 4);
            let c2 = this.rand(1, c1 - 1), m2 = this.rand(m1 + 1, 9);

            // Special case: 1cm - 3mm
            if (Math.random() < 0.2) {
                return { text: `1cm - ${m2}mm = ?`, answer: `${10 - m2}mm`, type: 'math-unit' };
            }

            let qText = `${c1}cm${m1 > 0 ? ' ' + m1 + 'mm' : ''} - ${c2}cm ${m2}mm = ?`;

            // Calc
            let totalVal1 = c1 * 10 + m1;
            let totalVal2 = c2 * 10 + m2;
            let diff = totalVal1 - totalVal2;
            let ansC = Math.floor(diff / 10);
            let ansM = diff % 10;

            return { text: qText, answer: `${ansC > 0 ? ansC + 'cm' : ''}${ansM > 0 ? ansM + 'mm' : ''}`, type: 'math-unit' };
        }
    }
    static genLengthMeter2() {
        // m and cm
        const isAdd = Math.random() < 0.5;
        if (isAdd) {
            let m1 = this.rand(1, 5), cm1 = this.rand(1, 5) * 10;
            let m2 = this.rand(1, 3), cm2 = this.rand(1, 4) * 10;

            // Simple: 1m + 2m
            if (Math.random() < 0.3) return { text: `${m1}m + ${m2}m = ?`, answer: `${m1 + m2}m`, type: 'math-unit' };

            // 1m 20cm + 50cm
            if (Math.random() < 0.5) {
                return { text: `${m1}m ${cm1}cm + ${cm2}cm = ?`, answer: `${m1}m${cm1 + cm2}cm`, type: 'math-unit' };
            }

            // 1m 50cm + 60cm (Carry to m)
            if (Math.random() < .5) {
                cm1 = 50; cm2 = 60;
                return { text: `${m1}m ${cm1}cm + ${cm2}cm = ?`, answer: `${m1 + 1}m10cm`, type: 'math-unit' };
            }

            return { text: `${m1}m ${cm1}cm + ${m2}m ${cm2}cm = ?`, answer: `${m1 + m2}m${cm1 + cm2}cm`, type: 'math-unit' };
        } else {
            // Sub
            let m1 = this.rand(2, 6);
            let m2 = this.rand(1, m1 - 1);

            // 3m - 1m
            if (Math.random() < 0.3) return { text: `${m1}m - ${m2}m = ?`, answer: `${m1 - m2}m`, type: 'math-unit' };

            // 1m - 20cm
            if (Math.random() < 0.4) {
                let deg = this.rand(1, 9) * 10;
                return { text: `1m - ${deg}cm = ?`, answer: `${100 - deg}cm`, type: 'math-unit' };
            }

            // 1m 80cm - 50cm
            let deg = this.rand(2, 5) * 10;
            return { text: `${m1}m ${deg + 30}cm - ${deg}cm = ?`, answer: `${m1}m30cm`, type: 'math-unit' };
        }
    } static genVol2() { let l = this.rand(1, 2), d = this.rand(1, 9); return { text: `${l}L ${d}dL = □dL`, answer: l * 10 + d, type: 'math' }; }
    static genTime2() { const h = this.rand(1, 10); return { text: `${h}時 から 2時間後 は<br>なん時？`, answer: h + 2, type: 'math' }; }
    static genShape2() { return { text: '3つの 直線で<br>かこまれた 形は？', answer: '三角形', type: 'choice', choices: this.shuffle(['三角形', '四角形', '五角形', '円']) }; }
    static genNum2() { return { text: '100を 12こ<br>あつめた 数は？', answer: 1200, type: 'math' }; }

    // --- G3 Generators ---
    static genDivSimple3() { let b = this.rand(2, 9), q = this.rand(2, 9); return { text: `${b * q}÷${b}=?`, answer: q, type: 'math' }; }
    static genDivRemain3() { const b = this.rand(2, 9), q = this.rand(2, 9), r = this.rand(1, b - 1), a = b * q + r, ans = `${q}あまり${r}`; return { text: `${a}÷${b}=?`, answer: ans, type: 'choice', choices: this.shuffle([ans, `${q + 1}あまり${r}`, `${q}あまり${r + 1}`, `${q - 1}あまり${r}`]) }; }
    static genMul3() { let a = this.rand(11, 99), b = this.rand(2, 9); return { text: `${a}×${b}=?`, answer: a * b, type: 'math' }; }
    static genDec3() { let a = this.rand(1, 9) / 10, b = this.rand(1, 9) / 10; return { text: `${a} + ${b} = ?`, answer: Math.round((a + b) * 10) / 10, type: 'math' }; }
    static genWeight3() { let k = this.rand(1, 5); return { text: `${k}kg = □g`, answer: k * 1000, type: 'math' }; }
    static genCircle3() { let r = this.rand(2, 9); return { text: `半径${r}cmの円の<br>直径は 何cm？`, answer: r * 2, type: 'math' }; }
    static genLarge3() { return { text: `1万を 10こ<br>あつめた 数は？`, answer: '10万', type: 'choice', choices: this.shuffle(['10万', '100万', '1000万', '1億']) }; }
    static genTime3() { let h = this.rand(1, 5); return { text: `${h}:00 から ${h}:30 までの<br>時間は 何分？`, answer: 30, type: 'math' }; }

    // --- G4 Generators ---
    static genDivLarge4() { let b = this.rand(2, 9), q = this.rand(11, 40); return { text: `${b * q}÷${b}=?`, answer: q, type: 'math' }; }
    static genDec4() { let a = this.rand(12, 50) / 10, b = this.rand(2, 5); return { text: `${a} × ${b} = ?`, answer: Math.round((a * b) * 10) / 10, type: 'math' }; }
    static genFrac4() { let w = this.rand(1, 3), n = this.rand(1, 3), d = this.rand(4, 8); return { text: `${w}と${n}/${d} を<br>仮分数(かぶんすう)に<br>すると？(分子のみ)`, answer: w * d + n, type: 'math' }; }
    static genExpr4() { let b = this.rand(2, 5), c = this.rand(2, 5), a = this.rand(15, 30); return { text: `${a} - ${b} × ${c} = ?`, answer: a - (b * c), type: 'math' }; }
    static genGeo4() { let W = this.rand(5, 9), H = this.rand(5, 9); return { text: `たて${H}cm 横${W}cm の<br>長方形の面積は？`, answer: W * H, type: 'math' }; }
    static genAngle4() { let a = this.rand(30, 80), b = this.rand(30, 80), c = 180 - a - b; return c > 0 ? { text: `三角形の2つの角が<br>${a}°と${b}°のとき<br>残りの角は？`, answer: c, type: 'math' } : this.genAngle4(); }
    static genCube4() { return { text: 'サイコロ(立方体)の<br>辺の数は いくつ？', answer: 12, type: 'math' }; }
    static genRound4() { let n = this.rand(11, 99) * 100 + this.rand(10, 99); return { text: `${n} を千の位まで<br>四捨五入すると？`, answer: Math.round(n / 1000) * 1000, type: 'math' }; }

    // --- G5 Generators ---
    static genDec5() { let a = this.rand(2, 8) / 10, b = this.rand(2, 8) / 10; return { text: `${a} × ${b} = ?`, answer: Math.round((a * b) * 100) / 100, type: 'math' }; }
    static genFracAddSub5() {
        const ds = [2, 3, 4, 5, 6, 8], d1 = ds[this.rand(0, ds.length - 1)];
        let d2 = ds[this.rand(0, ds.length - 1)]; while (d1 === d2) d2 = ds[this.rand(0, ds.length - 1)];
        const isAdd = Math.random() < .5, cd = d1 * d2, num = isAdd ? (d2 + d1) : Math.abs(d2 - d1); if (num === 0) return this.genFracAddSub5();
        const g = this.gcd(num, cd); return { text: `1/${d1} ${isAdd ? '+' : '-'} 1/${d2} = ?`, answer: `${num / g}/${cd / g}`, type: 'math-frac' };
    }
    static genVol5() { let a = this.rand(2, 5), b = this.rand(2, 5), c = this.rand(2, 5); return { text: `たて${a}cm 横${b}cm 高さ${c}cm<br>の 直方体の体積は？`, answer: a * b * c, type: 'math' }; }
    static genArea5() {
        if (Math.random() < 0.5) return this.genGeo5(); // Triangle
        let a = this.rand(2, 5), b = this.rand(6, 10), h = this.rand(2, 6);
        return { text: `上底${a}cm 下底${b}cm 高さ${h}cm<br>の台形の面積は？`, answer: (a + b) * h / 2, type: 'math' };
    }
    static genGeo5() { let r = this.rand(2, 6), h = this.rand(2, 6); return { text: `底辺${r * 2}cm 高さ${h}cm<br>の三角形の面積は？`, answer: r * h, type: 'math' }; }
    static genAvg5() { let a = this.rand(2, 8) * 2, b = this.rand(2, 8) * 2, c = this.rand(2, 8) * 2; return { text: `${a}, ${b}, ${c} の平均は？`, answer: (a + b + c) / 3, type: 'math' }; }
    static genRatio5() { let b = this.rand(1, 9) * 100, p = this.rand(1, 9) * 10; return { text: `${b}円の${p}%は？`, answer: b * (p / 100), type: 'math' }; }
    static genSpeed5() {
        const t = this.rand(0, 2);
        if (t == 0) { const s = this.rand(3, 8) * 10, ti = this.rand(2, 5); return { text: `時速${s}kmで${ti}時間進むと何km？`, answer: s * ti, type: 'math' }; }
        if (t == 1) { const s = this.rand(3, 8) * 10, ti = this.rand(2, 5), d = s * ti; return { text: `${d}kmを${ti}時間で進むと時速?km`, answer: s, type: 'math' }; }
        const s = this.rand(3, 8) * 10, ti = this.rand(2, 5), d = s * ti; return { text: `時速${s}kmで${d}km進む時間は？`, answer: ti, type: 'math' };
    }
    static genPoly5() { return { text: '正六角形の<br>角の大きさの合計は？', answer: 720, type: 'math' }; }

    // --- G6 Generators ---
    static genFracMulDiv6() {
        const d1 = this.rand(2, 5), d2 = this.rand(2, 5), n1 = 1, n2 = 1;
        if (Math.random() < .5) return { text: `1/${d1} × 1/${d2} = ?`, answer: `1/${d1 * d2}`, type: 'math-frac' };
        else return { text: `1/${d1} ÷ 1/${d2} = ?`, answer: `${d2}/${d1}`, type: 'math-frac' };
    }
    static genVol6() { let r = this.rand(2, 5), h = this.rand(2, 6); return { text: `半径${r}cm 高さ${h}cmの<br>円柱の体積は？<br>(円周率3.14)`, answer: Math.floor(r * r * 3.14 * h * 100) / 100, type: 'math', tool: 'calc' }; }
    static genRatio6() { let x = this.rand(2, 8), y = this.rand(2, 8); return { text: `x : ${x * y} = 1 : ${y}<br>xは？`, answer: x, type: 'math' }; }
    static genSym6() { return { text: '点対称な図形は<br>どっち？', answer: '平行四辺形', type: 'choice', choices: this.shuffle(['平行四辺形', '二等辺三角形', '台形', '五角形']) }; }
    static genProp6() { let r = this.rand(2, 5); return { text: `y = ${r}x のとき<br>x = 4 なら y = ?`, answer: r * 4, type: 'math' }; }
    static genData6() {
        // Types: 0=Odd median, 1=Even median, 2=Advanced
        const type = this.rand(0, 2);
        
        if (type === 0) {
            // Odd number of data (3, 5, 7)
            const count = this.rand(0, 2) * 2 + 3;
            const data = [];
            for(let i=0; i<count; i++) data.push(this.rand(1, 20));
            const sorted = [...data].sort((a,b)=>a-b);
            const med = sorted[Math.floor(count/2)];
            return { text: `次のデータの<br>中央値(メジアン)は？<br>[ ${data.join(', ')} ]`, answer: med, type: 'math' };
        }
        else if (type === 1) {
            // Even number of data (4, 6, 8)
            const count = this.rand(0, 2) * 2 + 4;
            const data = [];
            for(let i=0; i<count; i++) data.push(this.rand(1, 20) * 2); // Make numbers even so avg is integer often, or keep random
            // Reset to fully random to allow .5 answers
            for(let i=0; i<count; i++) data[i] = this.rand(1, 30);
            
            const sorted = [...data].sort((a,b)=>a-b);
            const m1 = sorted[count/2 - 1];
            const m2 = sorted[count/2];
            const med = (m1 + m2) / 2;
            return { text: `次のデータの<br>中央値(メジアン)は？<br>[ ${data.join(', ')} ]`, answer: med, type: 'math' };
        }
        else {
            // Advanced / Word Problems
            const sub = this.rand(0, 4);
            if (sub === 0) {
                 const data = [52, 55, 58, 50, 100];
                 // Shuffle
                 this.shuffle(data);
                 return { text: `卵の重さ(g)を量りました。<br>[ ${data.join(', ')} ]<br>中央値は？`, answer: 55, type: 'math' };
            }
            if (sub === 1) {
                return { text: `平均値が63g、中央値が55g。<br>極端な値(100g)があるとき<br>データの中心としてふさわしいのは？`, answer: '中央値', type: 'choice', choices: this.shuffle(['平均値', '中央値', '最頻値', '最大値']) };
            }
            if (sub === 2) {
                return { text: `1組(20人)の中央値は<br>何番目と何番目の人の<br>平均ですか？`, answer: '10番目と11番目', type: 'choice', choices: this.shuffle(['10番目と11番目', '10番目', '11番目', '9番目と10番目']) };
            }
            if (sub === 3) {
                return { text: `データ[ 2, 4, 6, x ]の<br>中央値が 5 のとき<br>x は いくつ？`, answer: 6, type: 'math' }; // Simplified logic assumption x >= 6
            }
            return { text: `漢字テストの点数<br>[ 80, 90, 70, 100 ]<br>中央値は？`, answer: 85, type: 'math' };
        }
    }
    static genGeo6() { let r = this.rand(2, 8); return { text: `円の面積は？(3.14)`, html: `<svg width="150" height="150"><circle cx="75" cy="75" r="${r * 6}" fill="#E1BEE7"/><text x="75" y="75" text-anchor="middle">${r}cm</text></svg>`, answer: Math.floor(r * r * 3.14 * 100) / 100, type: 'math', tool: 'calc' }; }

    // --- Advanced ---
    static generateAdvanced() {
        const types = ['travel', 'work', 'age', 'tree', 'combo']; const type = types[this.rand(0, types.length - 1)];
        if (type === 'travel') { const sA = this.rand(3, 5) * 10, sB = this.rand(4, 6) * 10, t = this.rand(2, 6), d = (sA + sB) * t; return { text: `A君は分速${sA}m、B君は分速${sB}mで<br>反対から歩きます。距離${d}m。<br>出会うのは何分後？`, answer: t, type: 'math' }; }
        if (type === 'work') { return { text: `A君は10日、B君は15日で終わる仕事。<br>2人で協力すると何日で終わる？`, answer: 6, type: 'math' }; }
        if (type === 'age') { return { text: `父40歳、子10歳。<br>父が子の2倍になるのは<br>子が何歳のとき？`, answer: 30, type: 'math' }; }
        if (type === 'tree') { const g = this.rand(3, 8), c = this.rand(5, 10), d = g * (c - 1); return { text: `${d}mの道に${g}mおきに木を植えます。<br>木は何本必要？`, answer: c, type: 'math' }; }
        if (type === 'combo') { const n = this.rand(4, 6), a = (n * (n - 1)) / 2; return { text: `${n}種類から2つ選ぶ<br>組み合わせは何通り？`, answer: a, type: 'math' }; }
        return this.genCalc1();
    }

    // --- Common ---
    static genClock(g) { let h = this.rand(1, 12), m = g === 1 ? (Math.random() < .5 ? 0 : 30) : this.rand(0, 11) * 5; const ans = `${h}:${m < 10 ? '0' + m : m}`; return { text: 'なんじ？', html: this.drawClock(h, m), answer: ans, type: 'choice', choices: this.shuffle([ans, `${this.rand(1, 12)}:00`, `${this.rand(1, 12)}:30`, `${this.rand(1, 12)}:15`]) }; }
    static drawClock(h, m) { const ha = (h % 12 + m / 60) * 30, ma = m * 6; let n = ''; for (let i = 1; i <= 12; i++)n += `<text x="${100 + 70 * Math.sin(i * 30 * Math.PI / 180)}" y="${100 - 70 * Math.cos(i * 30 * Math.PI / 180)}" font-size="14" text-anchor="middle" dominant-baseline="middle" fill="#555" font-weight="bold">${i}</text>`; return `<svg width="200" height="200" viewBox="0 0 200 200"><circle cx="100" cy="100" r="95" fill="white" stroke="#333" stroke-width="4"/><circle cx="100" cy="100" r="5" fill="#333"/>${n}<line x1="100" y1="100" x2="${100 + 50 * Math.sin(ha * Math.PI / 180)}" y2="${100 - 50 * Math.cos(ha * Math.PI / 180)}" stroke="#333" stroke-width="6" stroke-linecap="round"/><line x1="100" y1="100" x2="${100 + 70 * Math.sin(ma * Math.PI / 180)}" y2="${100 - 70 * Math.cos(ma * Math.PI / 180)}" stroke="#E91E63" stroke-width="4" stroke-linecap="round"/></svg>`; }

    static generateWord(g) {
        // Review available problems from: https://happylilac.net/ (Reference style)
        if (g === 1) return { text: `あめが 3こ あります。<br>2こ もらいました。<br>ぜんぶで いくつ？`, answer: 5, type: 'math' };
        if (g === 2) return { text: `1さらに ケーキが 3こ。<br>4さらで 何こ？`, answer: 12, type: 'math' };

        if (g === 3) {
            const types = [
                () => { const p = this.rand(2, 9) * 10, c = this.rand(2, 5); return { text: `${p}円の えんぴつを<br>${c}本 買いました。<br>代金は いくら？`, answer: p * c, type: 'math' }; },
                () => { const t = this.rand(12, 40), k = this.rand(2, 5), a = t * k; return { text: `あめが ${a}こ あります。<br>${k}人で 同じ数ずつ<br>わけると 1人何こ？`, answer: t, type: 'math' }; },
                () => { const km = this.rand(1, 3), m = this.rand(1, 9) * 100; return { text: `家から学校まで ${km}km${m}m<br>あります。<br>ぜんぶで 何m？`, answer: km * 1000 + m, type: 'math' }; },
                () => { const h = this.rand(8, 10), m = this.rand(10, 40); return { text: `${h}時${m}分に 家を出て<br>30分後に 着きました。<br>着いたのは 何時何分？`, answer: `${h}:${m + 30}`, type: 'choice', choices: this.shuffle([`${h}:${m + 30}`, `${h}:${m + 40}`, `${h + 1}:${m}`, `${h + 1}:${m - 30}`]) }; }
            ];
            return types[this.rand(0, types.length - 1)]();
        }

        if (g === 4) {
            const types = [
                () => { const n = this.rand(12, 30), p = this.rand(2, 8); return { text: `${n}個の おかさを<br>1人 ${p}個ずつ 配ります。<br>何人に 配れて<br>何個 あまる？`, answer: `${Math.floor(n / p)}あまり${n % p}`, type: 'choice', choices: this.shuffle([`${Math.floor(n / p)}あまり${n % p}`, `${Math.floor(n / p) + 1}あまり${n % p}`, `${Math.floor(n / p)}あまり${(n % p) + 1}`, `${Math.floor(n / p) - 1}あまり${n % p}`]) }; },
                () => { const w = this.rand(10, 30), h = this.rand(10, 20); return { text: `たて ${h}m、横 ${w}m の<br>長方形の 畑の面積は<br>何㎡ ですか？`, answer: w * h, type: 'math' }; },
                () => { const a = this.rand(1, 9) / 10, b = this.rand(1, 9) / 10; return { text: `ジュースが ${a}L あります。<br>${b}L 飲みました。<br>残りは 何L？`, answer: Math.round((a - b) * 10) / 10, type: 'math' }; }
            ];
            return types[this.rand(0, types.length - 1)]();
        }

        if (g === 5) {
            const types = [
                () => { const a = this.rand(2, 5) * 100, b = this.rand(2, 5) * 100, c = this.rand(2, 5) * 100; return { text: `A店${a}円, B店${b}円, C店${c}円<br>の ゲームソフト。<br>平均は いくら？`, answer: (a + b + c) / 3, type: 'math' }; },
                () => { const val = this.rand(10, 50) * 100, per = this.rand(1, 5) * 10; return { text: `定価 ${val}円 の<br>${per}%引き のねだんは？`, answer: val * (1 - per / 100), type: 'math' }; },
                () => { const s = this.rand(4, 12) * 10, t = this.rand(2, 5); return { text: `時速${s}km の 自動車が<br>${t}時間 走りました。<br>進んだ道のりは 何km？`, answer: s * t, type: 'math' }; },
                () => { const l = this.rand(1, 5), d = this.rand(1, 5); return { text: `米が ${l}kg あります。<br>1日 ${d / 10}kg ずつ食べると<br>何日で なくなる？`, answer: l / (d / 10), type: 'math' }; }
            ];
            return types[this.rand(0, types.length - 1)]();
        }

        if (g === 6) return { text: `時速4kmで2時間歩くと<br>何km進みますか？`, answer: 8, type: 'math' };
        return this.genCalc1();
    }
}
const GRADE1_PROBLEMS = [
    // 【1】 10までの たしざん
    { q: "1 + 2 = ?", a: 3 }, { q: "3 + 1 = ?", a: 4 }, { q: "2 + 2 = ?", a: 4 }, { q: "4 + 1 = ?", a: 5 }, { q: "5 + 2 = ?", a: 7 },
    { q: "1 + 6 = ?", a: 7 }, { q: "3 + 4 = ?", a: 7 }, { q: "2 + 5 = ?", a: 7 }, { q: "7 + 1 = ?", a: 8 }, { q: "4 + 4 = ?", a: 8 },
    { q: "6 + 3 = ?", a: 9 }, { q: "1 + 8 = ?", a: 9 }, { q: "5 + 4 = ?", a: 9 }, { q: "2 + 7 = ?", a: 9 }, { q: "3 + 6 = ?", a: 9 },
    { q: "8 + 2 = ?", a: 10 }, { q: "4 + 5 = ?", a: 9 }, { q: "7 + 3 = ?", a: 10 }, { q: "1 + 9 = ?", a: 10 }, { q: "5 + 5 = ?", a: 10 },
    { q: "2 + 8 = ?", a: 10 }, { q: "6 + 4 = ?", a: 10 }, { q: "3 + 7 = ?", a: 10 }, { q: "9 + 1 = ?", a: 10 }, { q: "0 + 5 = ?", a: 5 },
    // 【2】 10までの ひきざん
    { q: "3 - 1 = ?", a: 2 }, { q: "5 - 2 = ?", a: 3 }, { q: "4 - 3 = ?", a: 1 }, { q: "6 - 1 = ?", a: 5 }, { q: "2 - 2 = ?", a: 0 },
    { q: "7 - 4 = ?", a: 3 }, { q: "8 - 3 = ?", a: 5 }, { q: "5 - 5 = ?", a: 0 }, { q: "9 - 2 = ?", a: 7 }, { q: "6 - 4 = ?", a: 2 },
    { q: "10 - 1 = ?", a: 9 }, { q: "8 - 5 = ?", a: 3 }, { q: "7 - 2 = ?", a: 5 }, { q: "4 - 0 = ?", a: 4 }, { q: "9 - 6 = ?", a: 3 },
    { q: "10 - 5 = ?", a: 5 }, { q: "8 - 4 = ?", a: 4 }, { q: "7 - 6 = ?", a: 1 }, { q: "10 - 3 = ?", a: 7 }, { q: "9 - 4 = ?", a: 5 },
    { q: "6 - 5 = ?", a: 1 }, { q: "10 - 8 = ?", a: 2 }, { q: "8 - 7 = ?", a: 1 }, { q: "10 - 2 = ?", a: 8 }, { q: "9 - 9 = ?", a: 0 },
    // 【3】 20までの たしざん
    { q: "10 + 3 = ?", a: 13 }, { q: "12 + 4 = ?", a: 16 }, { q: "15 + 1 = ?", a: 16 }, { q: "11 + 7 = ?", a: 18 }, { q: "14 + 5 = ?", a: 19 },
    { q: "9 + 2 = ?", a: 11 }, { q: "8 + 3 = ?", a: 11 }, { q: "7 + 4 = ?", a: 11 }, { q: "6 + 5 = ?", a: 11 }, { q: "9 + 4 = ?", a: 13 },
    { q: "8 + 5 = ?", a: 13 }, { q: "7 + 6 = ?", a: 13 }, { q: "9 + 6 = ?", a: 15 }, { q: "8 + 7 = ?", a: 15 }, { q: "5 + 8 = ?", a: 13 },
    { q: "4 + 9 = ?", a: 13 }, { q: "7 + 7 = ?", a: 14 }, { q: "8 + 8 = ?", a: 16 }, { q: "9 + 9 = ?", a: 18 }, { q: "6 + 9 = ?", a: 15 },
    { q: "3 + 8 = ?", a: 11 }, { q: "5 + 7 = ?", a: 12 }, { q: "8 + 4 = ?", a: 12 }, { q: "9 + 7 = ?", a: 16 }, { q: "7 + 8 = ?", a: 15 },
    // 【4】 20までの ひきざん
    { q: "13 - 2 = ?", a: 11 }, { q: "15 - 4 = ?", a: 11 }, { q: "18 - 5 = ?", a: 13 }, { q: "19 - 7 = ?", a: 12 }, { q: "11 - 1 = ?", a: 10 },
    { q: "11 - 2 = ?", a: 9 }, { q: "12 - 3 = ?", a: 9 }, { q: "13 - 4 = ?", a: 9 }, { q: "14 - 5 = ?", a: 9 }, { q: "15 - 6 = ?", a: 9 },
    { q: "16 - 7 = ?", a: 9 }, { q: "17 - 8 = ?", a: 9 }, { q: "18 - 9 = ?", a: 9 }, { q: "11 - 5 = ?", a: 6 }, { q: "12 - 6 = ?", a: 6 },
    { q: "13 - 7 = ?", a: 6 }, { q: "14 - 8 = ?", a: 6 }, { q: "15 - 9 = ?", a: 6 }, { q: "11 - 9 = ?", a: 2 }, { q: "12 - 5 = ?", a: 7 },
    { q: "13 - 6 = ?", a: 7 }, { q: "14 - 7 = ?", a: 7 }, { q: "15 - 8 = ?", a: 7 }, { q: "16 - 9 = ?", a: 7 }, { q: "20 - 10 = ?", a: 10 }
];
