/* © 2026 Moosy Research. All rights reserved. */
"use strict";

class BossShip {
    constructor(word, wordId) {
        this.word = word; this.wordId = wordId;
        this.typedIndex = 0; this.hp = word.length;
        this.isBoss = true; this.active = true;
        
        this.x = canvas.width / 2; this.y = -100 * STATE.sf;
        this.targetY = 240 * STATE.sf;
        
        this.state = 'enter'; 
        this.color = '#ffea00';
        STATE.bossRef = this;
        
        this.capturedKeys = [];
        this.keyAnimations = []; 
        this.captureIndex = 0;
        this.releaseIndex = 0;
    }
    
    update(dt, time) {
        if (this.state === 'idle') {
            if (this.typedIndex !== this.lastIdx) { this.lastIdx = this.typedIndex; this.idleTime = 0; this.warned = false; }
            this.idleTime = (this.idleTime || 0) + dt;
            const lim = (4000 + this.word.length * 1200) * Math.max(0.5, 1 - (STATE.wave || 1) * CURVE.bossTimerDecay);
            if (this.idleTime > lim * 0.7 && !this.warned) { this.warned = true; createPopText("BOSS CHARGING!", this.x, this.y + 60 * STATE.sf, '#ffea00'); AudioFX.boss(); }
            if (this.idleTime > lim) { this.idleTime = 0; this.warned = false; damagePlayer(10 + Math.floor((STATE.wave || 1) * CURVE.dmgPerWave)); createPopText("BOSS STRIKE!", this.x, this.y + 60 * STATE.sf, '#ff0055'); }
        }
        if (this.state === 'enter') {
            this.y += (this.targetY - this.y) * 0.05 * (dt/16);
            if (Math.abs(this.targetY - this.y) < 5) this.state = 'idle';
        } 
        else {
            let anchorY = (this.state === 'shielded') ? 140 * STATE.sf : 240 * STATE.sf;
            let hoverY = anchorY + Math.cos(time/400) * (20 * STATE.sf);
            this.y += (hoverY - this.y) * 0.05 * (dt/16);
            this.x = (canvas.width/2) + Math.sin(time/500) * (50 * STATE.sf);
            
            let sizeMod = STATE.sf * 3.2; 

            if (this.state === 'capture_anim') {
                if (this.captureIndex < this.keyAnimations.length) {
                    let anim = this.keyAnimations[this.captureIndex];
                    let dx = this.x - anim.currX;
                    let dy = (this.y + (15 * sizeMod)) - anim.currY; 
                    let dist = Math.hypot(dx, dy);
                    
                    if (dist > 15 * STATE.sf) {
                        anim.currX += dx * 0.05 * (dt/16);
                        anim.currY += dy * 0.05 * (dt/16);
                        anim.rot += 0.15 * (dt/16);
                        anim.scale = Math.max(0.1, anim.scale - 0.015 * (dt/16));
                    } else {
                        this.captureIndex++;
                    }
                } else {
                    this.state = 'shielded';
                    this.spawnNextPracticeWord();
                }
            }
            else if (this.state === 'release_anim') {
                if (this.releaseIndex < this.keyAnimations.length) {
                    let anim = this.keyAnimations[this.releaseIndex];
                    let dx = anim.originX - anim.currX;
                    let dy = anim.originY - anim.currY;
                    let dist = Math.hypot(dx, dy);
                    
                    if (dist > 10 * STATE.sf) {
                        anim.currX += dx * 0.1 * (dt/16);
                        anim.currY += dy * 0.1 * (dt/16);
                        anim.rot -= 0.2 * (dt/16);
                        anim.scale = Math.min(1.0, anim.scale + 0.08 * (dt/16));
                        
                        if (Math.random() < 0.5) {
                            particles.push(new Particle(anim.currX, anim.currY, '#00ff66'));
                        }
                    } else if (!anim.snapped) {
                        anim.snapped = true;
                        anim.currX = anim.originX;
                        anim.currY = anim.originY;
                        anim.rot = 0;
                        anim.scale = 1.0;
                        createExplosion(anim.originX, anim.originY, '#00ff66');
                        AudioFX.bonus(); 
                        this.releaseIndex++; 
                    }
                } else {
                    markRescued(this.capturedKeys);
                    createPopText('DUAL FIRE: +' + Math.round(DUAL_BONUS * 100) + '% SCORE ON ' + this.capturedKeys.map(c => c.toUpperCase()).join(' '), canvas.width/2, this.y - (60*STATE.sf), '#ffea00', 0.006);
                    this.capturedKeys = [];
                    this.keyAnimations = [];
                    STATE.hostages.active = false;
                    if(UI.hostageCave) UI.hostageCave.style.display = 'none';
                    this.state = 'idle';
                    this.word = this.word.substring(this.typedIndex);
                    this.typedIndex = 0;
                }
            }
        }
    }

    triggerMistake(currChar, prevChar) {
        if (this.state !== 'idle') return;
        this.state = 'capture_anim';
        this.captureIndex = 0;
        this.capturedKeys = prevChar ? [prevChar, currChar] : [currChar];
        
        STATE.hostages.active = true;
        STATE.hostages.biogram = prevChar ? prevChar + currChar : currChar;
        STATE.hostages.singleChar = currChar;
        STATE.hostages.progress = 0;
        STATE.hostages.required = 5;
        STATE.hostages.keys = this.capturedKeys;
        
        this.keyAnimations = [];
        this.capturedKeys.forEach(char => {
            if (STATE.activeKeys[char]) {
                STATE.activeKeys[char].isAbducted = true;
                this.keyAnimations.push({
                    char: char, currX: STATE.activeKeys[char].x, currY: STATE.activeKeys[char].y,
                    originX: STATE.activeKeys[char].x, originY: STATE.activeKeys[char].y,
                    rot: 0, scale: 1.0, snapped: false
                });
            }
        });
        
        STATE.hostages.practiceWords = getPracticeWords(STATE.hostages.biogram, STATE.hostages.singleChar, 5);
        if(UI.hostageCave) UI.hostageCave.style.display = 'block';
        updateHostageUI();
        AudioFX.tractor();
        createPopText("TRACTOR BEAM LOCK!", canvas.width/2, this.y - (90*STATE.sf), '#00f3ff');
    }

    spawnNextPracticeWord() {
        if (STATE.hostages.progress >= STATE.hostages.required) {
            this.state = 'release_anim';
            this.releaseIndex = 0;
            AudioFX.rescue();
    //        createPopText("SHIELD FRACTURED! RELEASING KEYS!", canvas.width/2, this.y - (90*STATE.sf), '#00ff66');
		// Passed '0.006' so the text stays on screen much longer
            createPopText("SHIELD FRACTURED! RELEASING KEYS!", canvas.width/2, this.y - (90*STATE.sf), '#00ff66', 0.006);	
            return;
        }
        enemies.forEach(e => { if (e.isPractice) e.active = false; });
        let pWord = STATE.hostages.practiceWords[STATE.hostages.progress];
        let pId = "PRACTICE_" + Date.now();
        STATE.currentTarget = null;
        for(let i=0; i<pWord.length; i++) {
            enemies.push(new PracticeMissile(pWord, i, pWord.length, pId, this.x, this.y));
        }
    }

    draw(ctx, dt) {
        ctx.save(); ctx.translate(this.x, this.y);
        
        let sizeMod = STATE.sf * 3.2; 
        let now = Date.now();
        
        let activeAnim = null;
        if (this.state === 'capture_anim' && this.captureIndex < this.keyAnimations.length) {
            activeAnim = this.keyAnimations[this.captureIndex];
        } else if (this.state === 'release_anim' && this.releaseIndex < this.keyAnimations.length) {
            activeAnim = this.keyAnimations[this.releaseIndex];
        }

        if (activeAnim) {
            let mx = 0; let my = 15 * sizeMod; 
            let tx = activeAnim.currX - this.x; let ty = activeAnim.currY - this.y; 
            
            let dx = tx - mx; let dy = ty - my;
            let dist = Math.hypot(dx, dy);
            let angle = Math.atan2(dy, dx);
            
            ctx.save();
            ctx.translate(mx, my);
            ctx.rotate(angle);
            
            let pulse = 0.6 + 0.4 * Math.sin(now / 80);
            let beamGrad = ctx.createLinearGradient(0, 0, dist, 0);
            beamGrad.addColorStop(0, `rgba(0, 243, 255, ${0.9 * pulse})`);
            beamGrad.addColorStop(1, `rgba(0, 243, 255, 0.0)`);
            
            let endWidth = 40 * STATE.sf; 
            
            ctx.fillStyle = beamGrad;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(dist, endWidth);
            ctx.lineTo(dist, -endWidth);
            ctx.closePath();
            ctx.fill();
            
            let numLines = 6;
            ctx.lineWidth = 3 * STATE.sf;
            for (let i = 0; i < numLines; i++) {
                let dir = (this.state === 'capture_anim') ? -1 : 1;
                let speed = 0.6;
                let offset = ((now * speed * dir) + (i * (dist / numLines))) % dist;
                if (offset < 0) offset += dist; 
                
                let scanWidth = (offset / dist) * endWidth; 
                
                ctx.strokeStyle = `rgba(0, 243, 255, ${0.9 * pulse})`;
                ctx.beginPath();
                ctx.moveTo(offset, -scanWidth);
                ctx.lineTo(offset, scanWidth);
                ctx.stroke();
            }
            ctx.restore();
        }
        
        let throb = 0.5 + Math.sin(now/50)*0.5;
        ctx.shadowBlur = 30 * STATE.sf; ctx.shadowColor = 'var(--neon-pink)';
        ctx.fillStyle = `rgba(255, 0, 85, ${throb})`;
        ctx.beginPath(); ctx.arc(-18*sizeMod, -15*sizeMod, 8*sizeMod, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(18*sizeMod, -15*sizeMod, 8*sizeMod, 0, Math.PI*2); ctx.fill();

        ctx.shadowBlur = 20 * STATE.sf; ctx.shadowColor = 'var(--neon-purple)';
        ctx.strokeStyle = 'var(--neon-purple)'; ctx.lineWidth = 3 * STATE.sf;
        
        ctx.beginPath();
        ctx.moveTo(0, -25*sizeMod);            
        ctx.lineTo(25*sizeMod, -12*sizeMod);  
        ctx.lineTo(45*sizeMod, 15*sizeMod);   
        ctx.lineTo(22*sizeMod, 8*sizeMod);    
        ctx.lineTo(30*sizeMod, 30*sizeMod);   
        ctx.lineTo(12*sizeMod, 15*sizeMod);   
        ctx.lineTo(0, 20*sizeMod);            
        ctx.lineTo(-12*sizeMod, 15*sizeMod);  
        ctx.lineTo(-30*sizeMod, 30*sizeMod);  
        ctx.lineTo(-22*sizeMod, 8*sizeMod);   
        ctx.lineTo(-45*sizeMod, 15*sizeMod);  
        ctx.lineTo(-25*sizeMod, -12*sizeMod); 
        ctx.closePath();

        let hullGrad = ctx.createLinearGradient(0, -25*sizeMod, 0, 30*sizeMod);
        hullGrad.addColorStop(0, '#0a0a0f');
        hullGrad.addColorStop(0.5, '#161122');
        hullGrad.addColorStop(1, '#050308');
        ctx.fillStyle = hullGrad; ctx.fill(); ctx.stroke();

        ctx.strokeStyle = 'rgba(0, 243, 255, 0.4)'; ctx.lineWidth = 2 * STATE.sf;
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.moveTo(0, -25*sizeMod);
        ctx.lineTo(15*sizeMod, -5*sizeMod);
        ctx.lineTo(0, 10*sizeMod);
        ctx.lineTo(-15*sizeMod, -5*sizeMod);
        ctx.closePath();
        ctx.fillStyle = '#1e1a2b'; ctx.fill(); ctx.stroke();

        ctx.shadowBlur = 20 * STATE.sf; ctx.shadowColor = 'var(--neon-pink)';
        ctx.fillStyle = 'rgba(255, 0, 85, 0.9)';
        ctx.beginPath(); ctx.ellipse(-15*sizeMod, -2*sizeMod, 4*sizeMod, 12*sizeMod, -Math.PI/8, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(15*sizeMod, -2*sizeMod, 4*sizeMod, 12*sizeMod, Math.PI/8, 0, Math.PI*2); ctx.fill();

        ctx.shadowBlur = 25 * STATE.sf; ctx.shadowColor = 'var(--neon-blue)';
        ctx.fillStyle = '#e0ffff';
        ctx.beginPath(); ctx.ellipse(0, 15*sizeMod, 6*sizeMod, 3*sizeMod, 0, 0, Math.PI*2); ctx.fill();

        if (this.state === 'idle' || this.state === 'enter') {
            ctx.shadowBlur = 0; 
            let fSize = Math.floor(35 * STATE.sf);
            ctx.font = `800 ${fSize}px 'Oxanium'`; 
            ctx.textAlign = "left"; ctx.textBaseline = "middle";
            let fullWidth = ctx.measureText(this.word.toUpperCase()).width;
            let startX = -fullWidth / 2;
            for(let i=0; i<this.word.length; i++) {
                let char = this.word[i].toUpperCase();
                let cWidth = ctx.measureText(char).width;
                if (i < this.typedIndex) { ctx.fillStyle = 'rgba(0, 255, 102, 0.4)'; } 
                else if (i === this.typedIndex) { ctx.fillStyle = '#fff'; ctx.shadowBlur = 20 * STATE.sf; ctx.shadowColor = '#fff'; } 
                else { ctx.fillStyle = '#ffea00'; ctx.shadowBlur = 0; }
                
                ctx.fillText(char, startX, 55 * sizeMod);
                startX += cWidth;
                ctx.shadowBlur = 0;
            }
        }

        if (this.state === 'shielded' || this.state === 'release_anim') {
            ctx.shadowBlur = 30 * STATE.sf;
            ctx.shadowColor = 'var(--neon-pink)';
            ctx.strokeStyle = `rgba(255, 0, 85, ${0.5 + Math.sin(now/100)*0.3})`;
            ctx.lineWidth = 4 * STATE.sf;
            ctx.beginPath();
            ctx.arc(0, 0, 60*sizeMod, 0, Math.PI*2);
            ctx.stroke();
            
            ctx.strokeStyle = `rgba(0, 243, 255, ${0.2 + Math.cos(now/150)*0.2})`;
            ctx.lineWidth = 2 * STATE.sf;
            ctx.beginPath();
            ctx.arc(0, 0, 50*sizeMod, 0, Math.PI*2);
            ctx.stroke();
        }
        ctx.restore();

        if (this.state === 'capture_anim' || this.state === 'release_anim') {
            this.keyAnimations.forEach(anim => {
                if (anim.snapped) return; 

                ctx.save();
                ctx.translate(anim.currX, anim.currY);
                ctx.rotate(anim.rot);
                ctx.scale(anim.scale, anim.scale);
                
                ctx.lineWidth = 2 * STATE.sf; ctx.textAlign = "center"; ctx.textBaseline = "middle";
                ctx.strokeStyle = 'var(--neon-blue)'; ctx.shadowBlur = 30 * STATE.sf; ctx.shadowColor = 'var(--neon-blue)';
                
                let kData = STATE.activeKeys[anim.char];
                let kw = kData ? kData.w : 30 * STATE.sf;
                let kh = kData ? kData.h : 30 * STATE.sf;

                let keyGrad = ctx.createLinearGradient(0, -kh/2, 0, kh/2);
                keyGrad.addColorStop(0, `rgba(0, 243, 255, 0.9)`); 
                keyGrad.addColorStop(1, `rgba(0, 100, 150, 0.5)`);
                ctx.fillStyle = keyGrad;

                ctx.beginPath(); ctx.roundRect(-kw/2, -kh/2, kw, kh, 6 * STATE.sf); ctx.fill(); ctx.stroke();
                ctx.shadowBlur = 10 * STATE.sf; ctx.shadowColor = '#fff'; ctx.fillStyle = '#fff'; 
                ctx.font = `800 ${Math.max(14, kh * 0.5)}px 'Oxanium'`; 
                ctx.fillText(anim.char.toUpperCase(), 0, 2 * STATE.sf);
                ctx.restore();
            });
        }
    }
}

class PracticeMissile {
    constructor(word, index, totalInWord, wordId, startX, startY) {
        this.char = word[index].toLowerCase(); this.word = word; this.wordId = wordId; 
        this.index = index; this.isBoss = false; this.isPractice = true;
        this.targetNode = STATE.activeKeys[this.char] || {x: canvas.width/2, y: canvas.height};
        this.x = startX; this.y = startY;
        
        let spacing = 60 * STATE.sf; let wordWidth = totalInWord * spacing;
        this.formX = (canvas.width/2) - (wordWidth/2) + (index * spacing);
        this.formY = 350 * STATE.sf;
        
        this.active = true; this.targeted = false; 
        this.color = '#ffea00'; 
    }

    update(dt, time) {
        if (!this.active) return;
        let dx = this.formX - this.x; let dy = this.formY - this.y;
        let speed = 0.05; 
        this.x += dx * speed * (dt/16); this.y += dy * speed * (dt/16);
        this.x += Math.sin(time/200 + this.index) * (2 * STATE.sf);
        
        let splitLine = canvas.height - hudHeight();
        if(this.y > splitLine) { 
            enemies.forEach(e => { if (e.wordId === this.wordId) e.active = false; });
            if (STATE.currentTarget && STATE.currentTarget.wordId === this.wordId) STATE.currentTarget = null;
            damagePlayer(5); createExplosion(this.x, this.y, this.color);
            if (STATE.bossRef) STATE.bossRef.spawnNextPracticeWord();
        }
    }

    draw(ctx) {
        ctx.save(); ctx.translate(this.x, this.y);
        let sizeMod = STATE.sf * 1.5;
        ctx.shadowBlur = 15 * STATE.sf; ctx.shadowColor = this.color;
        ctx.strokeStyle = this.color; ctx.lineWidth = 2 * STATE.sf;
        ctx.beginPath();
        ctx.moveTo(0, -15 * sizeMod); ctx.lineTo(10 * sizeMod, 0); ctx.lineTo(0, 15 * sizeMod); ctx.lineTo(-10 * sizeMod, 0);
        ctx.closePath();
        ctx.fillStyle = 'rgba(255, 234, 0, 0.2)'; ctx.fill(); ctx.stroke();

        if(!arcadeOn() && STATE.currentTarget && STATE.currentTarget.wordId === this.wordId && STATE.currentTarget.index === this.index) {
            ctx.shadowColor = '#fff'; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1 * STATE.sf;
            ctx.beginPath(); ctx.arc(0, 0, 25 * sizeMod, 0, Math.PI*2); ctx.stroke();
        }

        ctx.shadowBlur = 0; ctx.fillStyle = '#fff';
        let fSize = Math.max(16, Math.floor(22 * STATE.sf));
        ctx.font = `800 ${fSize}px 'Oxanium'`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(this.char.toUpperCase(), 0, -25 * sizeMod);
        ctx.restore();
    }
}

class SwarmEnemy {
    constructor(word, index, totalInWord, wordId = null) {
        this.char = word[index].toLowerCase(); this.word = word; this.wordId = wordId || word; 
        this.index = index; this.isBoss = false;
        this.targetNode = STATE.activeKeys[this.char] || {x: canvas.width/2, y: canvas.height};
        this.state = 'enter'; 
        this.x = (canvas.width / 2) + (Math.random() * 400 - 200) * STATE.sf; this.y = -50 * STATE.sf;
        this.sideRight = this.wordId.charCodeAt(this.wordId.length - 1) % 2 === 0;
        
        let spacing = 70 * STATE.sf; let wordWidth = totalInWord * spacing;
        this.formX = (canvas.width/2) - (wordWidth/2) + (index * spacing);
        
        let hsh = 0; for (const ch of String(this.wordId)) hsh = (hsh * 31 + ch.charCodeAt(0)) >>> 0;
        const slot = STATE.slot || 0, n = totalInWord, mid = (n - 1) / 2;
        this.pattern = (hsh + slot * 2) % 6; this.slot = slot;
        const shape = [0, Math.abs(index - mid) * 16, -Math.sin(Math.PI * index / Math.max(1, n - 1)) * 28, Math.sin(index * 1.2) * 20][(hsh >>> 3) % 4];
        this.formX += (slot % 2 === 0 ? -1 : 1) * 60 * STATE.sf;
        this.formY = ((STATE.challenge ? 90 + slot * 55 : 110 + slot * 70) + shape) * STATE.sf;
        
        this.active = true; this.targeted = false; 
        this.color = handColor(this.targetNode.color === 'var(--neon-blue)');
    }

    update(dt, time) {
        let diff = DATA.DIFFICULTY[STATE.difficulty || 'contender'];
        let waveScale = Math.min(CURVE.speedCap, STATE.wave * curveOf(CURVE.speedPerWave)); 
        let baseSpeed = (diff.baseSpeed + waveScale) * Math.min(1.4, Math.max(0.6, 0.6 + STATE.currentWPM / 150)) * (STATE.speedMod || 1) * ((STATE.perk && STATE.perk.diveMul) || 1);

        if (this.state === 'ufo') {
            this.x += this.vx * (dt / 16);
            if (this.x < -120 * STATE.sf || this.x > canvas.width + 120 * STATE.sf) this.active = false;
            return;
        }
        if(this.state === 'enter') {
            this.enterT = (this.enterT || 0) + dt;
            const W = canvas.width, H = canvas.height, sf = STATE.sf, pat = this.pattern % 6;
            if (this.sx === undefined) {
                const right = (pat === 2) ? (this.index % 2 === 0) : this.sideRight;
                const top = (pat === 1 || pat === 3);
                this.sx = top ? W / 2 + (this.sideRight ? 1 : -1) * 120 * sf : (right ? W + 60 * sf : -60 * sf);
                this.sy = top ? -40 * sf : (pat === 4 ? H * 0.5 : (pat === 2 ? 100 * sf : 40 * sf));
            }
            const p = Math.min(1, Math.max(0, this.enterT - this.index * 140) / 2400);
            const e = p * p * (3 - 2 * p), q = 1 - p, d = this.sideRight ? -1 : 1;
            let ox = 0, oy = 0;
            if (pat === 0) { ox = Math.sin(p * 6.283) * 140 * sf * q * d; oy = (1 - Math.cos(p * 6.283)) * 70 * sf * q; }
            else if (pat === 1) { const th = p * 12.566 * d; ox = (Math.cos(th) - 1) * 150 * sf * q; oy = Math.sin(th) * 150 * sf * q; }
            else if (pat === 2) { oy = Math.sin(p * Math.PI) * 120 * sf; }
            else if (pat === 3) { ox = Math.sin(p * 9.42 + this.index * 0.8) * 130 * sf * q; }
            else if (pat === 4) { oy = -Math.sin(p * Math.PI) * 260 * sf; ox = Math.sin(p * 6.283) * 60 * sf * q * d; }
            else { ox = Math.sin(p * 6.283) * 140 * sf * d; oy = Math.sin(p * 12.566) * 60 * sf * q; }
            this.x = this.sx + (this.formX - this.sx) * e + ox;
            this.y = this.sy + (this.formY - this.sy) * e + oy;
            if (p >= 1) this.state = STATE.challenge ? 'fly' : 'hover';
        }
        else if (this.state === 'hover') {
            const still = !!(STATE.coach && STATE.coach.freeze);   // in flight training the letters wait for you
            if (!still) this.formY += 0.2 * STATE.sf * (dt/16) * (STATE.speedMod || 1);
            this.x = this.formX + Math.sin(time/900 + (this.slot || 0)) * (8 * STATE.sf);
            this.y = this.formY + Math.cos(time/400 + this.index) * (10 * STATE.sf);
            
            if (still) { this.hoverT = 0; this.diveFuse = 0; } else this.hoverT = (this.hoverT || 0) + dt;
            if (this.diveFuse && time > this.diveFuse) { this.state = 'dive'; onDiveStart(this.wordId); enemies.forEach(e => { if (e.wordId === this.wordId && (e.state === 'hover' || e.state === 'enter')) e.state = 'dive'; }); }
            let diveChance = 0.0005 + (STATE.wave * curveOf(CURVE.diveGrowth));
            if (enemies.length <= 8) diveChance += diff.rush;
            if (this.hoverT > graceMs(diff) && Math.random() < diveChance / this.word.length) { this.state = 'dive'; onDiveStart(this.wordId); enemies.forEach(e => { if (e.wordId === this.wordId && e.state === 'hover') e.state = 'dive'; }); }
        }
        else if (this.state === 'snake') { /* position is driven by updateSnakes() */ }
        else if (this.state === 'fly') {
            this.y += 0.5 * STATE.sf * (dt/16); this.x += Math.sin(time/450 + this.index) * 1.2 * STATE.sf * (dt/16);
        }
        else if (this.state === 'dive') {
            let dx = this.targetNode.x - this.x; this.x += dx * 0.02 * (dt/16);
            this.diveT = (this.diveT || 0) + dt; this.x += Math.cos(this.diveT / 500 + this.index) * 2.5 * STATE.sf * (dt/16);
            this.y += baseSpeed * STATE.sf * (dt/16); 
            this.x += Math.sin(time/100) * (5 * STATE.sf);
        }

        let splitLine = canvas.height - hudHeight();
        if(this.y > splitLine) { this.active = false; this.crossed = true; if (STATE.challenge) STATE.challengeMissed = (STATE.challengeMissed || 0) + 1; if (!STATE.challenge) { if (STATE.shield) { STATE.shield = false; createPopText('SHIELD BLOCKED!', this.x, this.y, '#ffd700'); } else damagePlayer(missDamage(diff)); } createExplosion(this.x, this.y, this.color); }
    }

    draw(ctx) {
        ctx.save(); ctx.translate(this.x, this.y);
        let sizeMod = STATE.sf * 1.5;
        let now = Date.now();
        
        let enginePulse = Math.sin(now/50 + this.index) * 2;
        ctx.shadowBlur = 15 * STATE.sf; ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;
        ctx.beginPath(); ctx.arc(-5*sizeMod, 12*sizeMod, 3*sizeMod + enginePulse, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(5*sizeMod, 12*sizeMod, 3*sizeMod + enginePulse, 0, Math.PI*2); ctx.fill();

        ctx.strokeStyle = this.color; ctx.lineWidth = 2 * STATE.sf;
        ctx.beginPath();
        ctx.moveTo(-4 * sizeMod, -16 * sizeMod); ctx.lineTo(-2 * sizeMod, -22 * sizeMod);
        ctx.lineTo(0, -16 * sizeMod); ctx.lineTo(2 * sizeMod, -22 * sizeMod);
        ctx.lineTo(4 * sizeMod, -16 * sizeMod);
        ctx.bezierCurveTo(18 * sizeMod, -16 * sizeMod, 22 * sizeMod, 0, 16 * sizeMod, 10 * sizeMod);
        ctx.lineTo(6 * sizeMod, 8 * sizeMod); ctx.lineTo(0, 12 * sizeMod);
        ctx.lineTo(-6 * sizeMod, 8 * sizeMod); ctx.lineTo(-16 * sizeMod, 10 * sizeMod);
        ctx.bezierCurveTo(-22 * sizeMod, 0, -18 * sizeMod, -16 * sizeMod, -4 * sizeMod, -16 * sizeMod);
        ctx.closePath(); 
        
        let hullGrad = ctx.createLinearGradient(0, -22*sizeMod, 0, 12*sizeMod);
        hullGrad.addColorStop(0, '#111'); hullGrad.addColorStop(0.5, '#223'); hullGrad.addColorStop(1, '#050505');
        ctx.fillStyle = hullGrad; ctx.fill(); ctx.stroke();
        
        ctx.beginPath(); ctx.moveTo(0, -10*sizeMod); ctx.lineTo(12*sizeMod, 0); ctx.moveTo(0, -10*sizeMod); ctx.lineTo(-12*sizeMod, 0);
        ctx.strokeStyle = `rgba(255,255,255,0.2)`; ctx.stroke();

        ctx.shadowBlur = 15 * STATE.sf; ctx.shadowColor = this.color;
        ctx.fillStyle = this.color; ctx.beginPath(); ctx.ellipse(0, -6*sizeMod, 4*sizeMod, 6*sizeMod, 0, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.shadowBlur = 0; ctx.beginPath(); ctx.ellipse(0, -7*sizeMod, 1.5*sizeMod, 3*sizeMod, 0, 0, Math.PI*2); ctx.fill();

        if(STATE.currentTarget && STATE.currentTarget.wordId === this.wordId && STATE.currentTarget.index === this.index) {
            ctx.shadowColor = '#fff'; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1 * STATE.sf;
            ctx.beginPath(); ctx.arc(0, 0, 25 * sizeMod, 0, Math.PI*2); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(-30*sizeMod, 0); ctx.lineTo(-20*sizeMod, 0); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(30*sizeMod, 0); ctx.lineTo(20*sizeMod, 0); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(0, -30*sizeMod); ctx.lineTo(0, -20*sizeMod); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(0, 30*sizeMod); ctx.lineTo(0, 20*sizeMod); ctx.stroke();
        }

        ctx.shadowBlur = 0; ctx.fillStyle = '#fff';
        let fSize = Math.max(16, Math.floor(22 * STATE.sf));
        ctx.font = `800 ${fSize}px 'Oxanium'`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        if (!arcadeOn()) ctx.fillText(this.char.toUpperCase(), 0, -35 * sizeMod);
        
        ctx.restore();
    }
}

class BonusDrone {
    constructor(isRescue = false, kind = 'emp') {
        this.isRescue = isRescue; this.kind = kind; this.color = isRescue ? '#ffea00' : (kind === 'arcade' ? '#bc13fe' : '#00ff66'); this.rgb = isRescue ? '255,234,0' : (kind === 'arcade' ? '188,19,254' : '0,255,102');
        let keys = Object.keys(STATE.activeKeys).filter(k => /[a-z]/.test(k) && !STATE.activeKeys[k].isAbducted && keyOpen(k));
        this.char = keys.length > 0 ? keys[Math.floor(Math.random() * keys.length)] : 'a';
        this.y = (100 + Math.random() * 200) * STATE.sf;
        this.dir = Math.random() > 0.5 ? 1 : -1; 
        this.x = this.dir === 1 ? -50 : canvas.width + 50;
        this.speed = (150 + Math.random() * 100) * STATE.sf; 
        this.active = true; this.targeted = false;
    }
    update(dt) { 
        this.x += this.dir * this.speed * (dt/1000); 
        this.y += Math.sin(Date.now() / 300) * 0.5 * STATE.sf;
        if ((this.dir === 1 && this.x > canvas.width + 50) || (this.dir === -1 && this.x < -50)) { this.active = false; }
    }
    draw(ctx) {
        ctx.save(); ctx.translate(this.x, this.y);
        let sizeMod = STATE.sf * 1.5; let now = Date.now();
        ctx.shadowBlur = 25 * STATE.sf; ctx.shadowColor = this.color; 
        let pulse = 0.6 + Math.sin(now / 100) * 0.4;
        ctx.strokeStyle = `rgba(${this.rgb}, ${pulse})`; ctx.lineWidth = 2 * STATE.sf;
        ctx.beginPath(); ctx.ellipse(0, 0, 24*sizeMod, 12*sizeMod, 0, 0, Math.PI*2); ctx.stroke();
        ctx.shadowBlur = 10 * STATE.sf; ctx.beginPath();
        ctx.moveTo(-18*sizeMod, 0); ctx.lineTo(-10*sizeMod, -8*sizeMod); ctx.lineTo(10*sizeMod, -8*sizeMod);
        ctx.lineTo(18*sizeMod, 0); ctx.lineTo(10*sizeMod, 8*sizeMod); ctx.lineTo(-10*sizeMod, 8*sizeMod); ctx.closePath();
        let hullGrad = ctx.createLinearGradient(0, -8*sizeMod, 0, 8*sizeMod);
        hullGrad.addColorStop(0, '#333'); hullGrad.addColorStop(0.5, '#111'); hullGrad.addColorStop(1, '#000');
        ctx.fillStyle = hullGrad; ctx.fill(); ctx.strokeStyle = this.color; ctx.lineWidth = 2 * STATE.sf; ctx.stroke();
        ctx.shadowBlur = 0; ctx.strokeStyle = this.color; ctx.lineWidth = 2 * STATE.sf;
        ctx.beginPath(); ctx.arc(0, 0, 16*sizeMod, now/200, Math.PI/2 + now/200); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, 0, 16*sizeMod, Math.PI + now/200, Math.PI*1.5 + now/200); ctx.stroke();
        ctx.fillStyle = `rgba(${this.rgb}, 0.15)`;
        ctx.beginPath(); ctx.arc(0, 0, 12*sizeMod, 0, Math.PI*2); ctx.fill();
        
        ctx.shadowBlur = 15 * STATE.sf; ctx.shadowColor = this.color; ctx.fillStyle = '#fff'; 
        ctx.font = `800 ${Math.floor(18 * sizeMod)}px 'Oxanium'`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; 
        ctx.fillText(this.char.toUpperCase(), 0, 2*STATE.sf);
        if (this.kind === 'arcade') { ctx.font = `800 ${Math.floor(10 * sizeMod)}px 'Oxanium'`; ctx.fillText('ARCADE', 0, -22 * sizeMod); }
        
        ctx.shadowBlur = 15 * STATE.sf; ctx.fillStyle = this.color;
        let trailPulse = Math.random() * 6 * sizeMod;
        if(this.dir === 1) { ctx.beginPath(); ctx.ellipse(-18*sizeMod - trailPulse/2, 0, 4*sizeMod + trailPulse, 2*sizeMod, 0, 0, Math.PI*2); ctx.fill(); } 
        else { ctx.beginPath(); ctx.ellipse(18*sizeMod + trailPulse/2, 0, 4*sizeMod + trailPulse, 2*sizeMod, 0, 0, Math.PI*2); ctx.fill(); }
        ctx.restore();
    }
}

// Keys given back after the rescue words fire two lasers and score a little more (DUAL_BONUS). It lasts for the rest of the run.
function markRescued(chars) {
    chars.forEach(char => {
        if (!STATE.activeKeys[char]) return;
        STATE.activeKeys[char].isAbducted = false; STATE.activeKeys[char].isDual = true; STATE.dualChars[char] = true;
    });
}

class Laser {
    constructor(x, y, targetEnemy, hitCombo, isDualOffset = 0) {
        this.x = x + isDualOffset; this.y = y; this.target = targetEnemy; this.hitCombo = hitCombo; 
        this.dual = isDualOffset !== 0; this.speed = 45 * STATE.sf; this.active = true; this.color = handColor(x < canvas.width/2);
    }
    update(dt) {
        if(!this.target.active) { this.active = false; return; }
        let dx = this.target.x - this.x; let dy = this.target.y - this.y; let dist = Math.hypot(dx, dy);
        
        if (dist < this.speed * (dt/16)) {
            this.active = false; 
            if(this.target instanceof BonusDrone) {
                this.target.active = false; createExplosion(this.target.x, this.target.y, this.target.color); AudioFX.bonus();
                if (this.target.kind === 'arcade') { arcadeCollected(); }
                else if (this.target.isRescue && STATE.stolenKeys.length > 0) {
                    let tk = STATE.stolenKeys.shift();
                    if(STATE.activeKeys[tk]) {
                        STATE.activeKeys[tk].isAbducted = false; STATE.activeKeys[tk].isDual = true; AudioFX.rescue();
                        createPopText(`[${tk.toUpperCase()}] RESCUED! DUAL FIRE UNLOCKED!`, canvas.width/2, this.target.y, '#00ff66');
                        particles.push(new RescueParticle(this.target.x, this.target.y, STATE.activeKeys[tk].x, STATE.activeKeys[tk].y, '#00ff66'));
                    }
                } else {
                    let diffScoreMod = DATA.DIFFICULTY[STATE.difficulty || 'contender'].scoreMod;
                    addEmpCharge(25); STATE.score += Math.floor(500 * STATE.scoreMultiplier * diffScoreMod); 
                    createPopText("+25% EMP INSTALLED!", this.target.x, this.target.y - 30, '#00ff66');
                }
                updateUI(); return;
            }
            if(this.target.isBoss) {
                createExplosion(this.x, this.y, '#fff'); 
                this.target.hp--; 
                if (this.target.hp <= 0) {
                    this.target.active = false; STATE.bossRef = null;
                    createExplosion(this.target.x, this.target.y, this.target.color); AudioFX.explode();
                    
                    if (this.target.capturedKeys && this.target.capturedKeys.length > 0) {
                        this.target.capturedKeys.forEach(char => {
                            if (STATE.activeKeys[char]) STATE.activeKeys[char].isAbducted = false;
                        });
                        STATE.hostages.active = false;
                        if(UI.hostageCave) UI.hostageCave.style.display = 'none';
                        enemies = enemies.filter(en => !en.isPractice);
                    }
                }
            } else {
                this.target.active = false; createExplosion(this.target.x, this.target.y, this.target.color); AudioFX.explode();
                if (STATE.challenge) STATE.challengeHit = (STATE.challengeHit || 0) + 1;
            }
            
            let diffScoreMod = DATA.DIFFICULTY[STATE.difficulty || 'contender'].scoreMod;
            STATE.score += Math.floor((100 + Math.min(this.hitCombo, CURVE.comboCap) * 10) * STATE.scoreMultiplier * diffScoreMod * (this.dual ? 1 + DUAL_BONUS : 1)); 
            addEmpCharge(5 + this.hitCombo); updateUI(); return;
        }
        this.x += (dx/dist) * this.speed * (dt/16); this.y += (dy/dist) * this.speed * (dt/16);
    }
    draw(ctx) {
        ctx.save(); ctx.shadowBlur = 20 * STATE.sf; ctx.shadowColor = this.color; 
        ctx.fillStyle = this.color; ctx.beginPath(); ctx.ellipse(this.x, this.y, 4 * STATE.sf, 16 * STATE.sf, 0, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.shadowBlur = 0; ctx.beginPath(); ctx.ellipse(this.x, this.y, 1.5 * STATE.sf, 10 * STATE.sf, 0, 0, Math.PI*2); ctx.fill();
        ctx.restore();
    }
}

class Particle {
    constructor(x, y, color) { this.x = x; this.y = y; this.color = color; this.vx = (Math.random() - 0.5) * 20 * STATE.sf; this.vy = (Math.random() - 0.5) * 20 * STATE.sf; this.life = 1.0; }
    update(dt) { this.x += this.vx * (dt/16); this.y += this.vy * (dt/16); this.life -= 0.04 * (dt/16); }
}

class RescueParticle {
    constructor(sx, sy, tx, ty, color) { this.x = sx; this.y = sy; this.tx = tx; this.ty = ty; this.color = color; this.life = 1.0; this.speed = 15 * STATE.sf; }
    update(dt) {
        let dx = this.tx - this.x; let dy = this.ty - this.y; let dist = Math.hypot(dx, dy);
        if (dist < this.speed * (dt/16)) { this.life = 0; createExplosion(this.tx, this.ty, this.color); return; }
        this.x += (dx/dist) * this.speed * (dt/16); this.y += (dy/dist) * this.speed * (dt/16);
    }
    draw(ctx) { ctx.save(); ctx.fillStyle = this.color; ctx.shadowBlur = 30 * STATE.sf; ctx.shadowColor = this.color; ctx.beginPath(); ctx.arc(this.x, this.y, 10 * STATE.sf, 0, Math.PI*2); ctx.fill(); ctx.restore(); }
}

// ---- Centipede-style snakes: a word crawls down the screen in a zig-zag, speeds up every row, and splits when you slip ----
let snakes = [], SNAKE_SPLITS = 0;
const SNAKE_SPACING = 52;
function snakeGeom() {
    const sf = STATE.sf, W = canvas.width, L = Math.min(W - 100 * sf, 760 * sf);
    return { sf, L, m: (W - L) / 2, rowH: 62 * sf, y0: 55 * sf, P: L + 62 * sf };
}
function snakePos(right, d) {
    const g = snakeGeom();
    if (d < 0) return { x: right ? g.m + d : g.m + g.L - d, y: g.y0 };
    const r = Math.floor(d / g.P), rem = d - r * g.P, rowRight = (r % 2 === 0) === right;
    if (rem < g.L) return { x: rowRight ? g.m + rem : g.m + g.L - rem, y: g.y0 + r * g.rowH };
    return { x: rowRight ? g.m + g.L : g.m, y: g.y0 + r * g.rowH + (rem - g.L) };
}
class Snake {
    constructor(letters, right, d, mul = 1) { this.letters = letters; this.right = right; this.d = d; this.mul = mul; }
    alive() { return this.letters.filter(l => l.active && enemies.indexOf(l) >= 0); }
}
function startSnake(letters, k) {
    const sp = SNAKE_SPACING * STATE.sf, n = letters.length;
    const s = new Snake(letters, k % 2 === 0, -(n * sp + 60 * STATE.sf) - k * (n * sp + 220 * STATE.sf));
    letters.forEach(e => { e.state = 'snake'; e.snake = s; e.snakeSlot = e.index; });
    snakes.push(s);
}
function addMushroom(x, y) { if (STATE.mushrooms.length < 15) STATE.mushrooms.push({ x, y }); }
function updateSnakes(dt) {
    const g = snakeGeom(), sp = SNAKE_SPACING * g.sf, base = ({ beginner: 100, academy: 130, contender: 170, apex: 230 })[STATE.difficulty || 'contender'] * g.sf;
    for (let i = snakes.length - 1; i >= 0; i--) {
        const s = snakes[i], alive = s.alive();
        s.letters.forEach(l => { if (!l.active && !l.crossed && !l.mush) { l.mush = true; addMushroom(l.x, l.y); } });
        s.letters = alive;
        if (alive.length === 0) { snakes.splice(i, 1); continue; }
        const row = Math.max(0, Math.floor(s.d / g.P));
        s.d += base * s.mul * (1 + 0.10 * row) * (STATE.speedMod || 1) * (dt / 1000);
        alive.forEach(l => { const p = snakePos(s.right, s.d - l.snakeSlot * sp); l.x = p.x; l.y = p.y; });
    }
}
function drawSnakes(ctx, time) {
    snakes.forEach(s => {
        const a = s.letters.slice().sort((p, q) => p.snakeSlot - q.snakeSlot);
        ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = 6 * STATE.sf; ctx.strokeStyle = 'rgba(122,255,176,0.45)';
        for (let i = 0; i + 1 < a.length; i++) if (a[i + 1].snakeSlot - a[i].snakeSlot === 1) { ctx.beginPath(); ctx.moveTo(a[i].x, a[i].y); ctx.lineTo(a[i + 1].x, a[i + 1].y); ctx.stroke(); }
        if (a[0]) { ctx.strokeStyle = '#ffea00'; ctx.lineWidth = 3 * STATE.sf; ctx.globalAlpha = 0.6 + 0.4 * Math.sin(time / 150); ctx.beginPath(); ctx.arc(a[0].x, a[0].y, 28 * STATE.sf, 0, 6.283); ctx.stroke(); }
        ctx.restore();
    });
}
function drawMushrooms(ctx) {
    STATE.mushrooms.forEach(m => {
        const r = 8 * STATE.sf; ctx.save();
        ctx.fillStyle = '#f4e9d8'; ctx.fillRect(m.x - r * 0.3, m.y, r * 0.6, r * 0.9);
        ctx.fillStyle = '#ff5fb3'; ctx.beginPath(); ctx.arc(m.x, m.y, r, Math.PI, 0); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.arc(m.x - r * 0.35, m.y - r * 0.4, r * 0.18, 0, 6.283); ctx.fill();
        ctx.restore();
    });
}
// A slip while locked on a snake cuts it in two: the front keeps going faster, the rear slows down.
function splitSnake(wordId) {
    const s = snakes.find(sn => sn.letters.some(l => l.wordId === wordId));
    if (!s) return;
    const rem = s.alive().filter(l => l.wordId === wordId).sort((a, b) => a.index - b.index);
    if (rem.length < 4) return;
    const m = Math.ceil(rem.length / 2), head = rem.slice(0, m), tail = rem.slice(m);
    const cut = rem[0].word.slice(0, tail[0].index), tailWord = tail.map(l => l.char).join(''), newId = wordId + 's' + (++SNAKE_SPLITS);
    head.forEach(l => { l.word = cut; });
    tail.forEach((l, j) => { l.wordId = newId; l.word = tailWord; l.index = j; });
    s.letters = s.letters.filter(l => tail.indexOf(l) < 0); s.mul = 1.25;
    snakes.push(new Snake(tail, s.right, s.d, 0.7));
    createPopText('SPLIT!', tail[0].x, tail[0].y - 30 * STATE.sf, '#ffea00');
}
