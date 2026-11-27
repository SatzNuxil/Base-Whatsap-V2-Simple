/*
BASE WHATSAP SIMPLE MADE BY SATZ 

DEVELOPER: SATZ
SUPPORT: LEVVI
CHANNEL: t.me/onlysatz1 
CHANNEL: https://whatsapp.com/channel/0029VbEKnL4GpLHTS92zrT2z

LICENCE 

NO SELL BASE FREE ⚠️
NO HPUS CR ⚠️
NO MENGATAS NAMA KAN BASE INI MILIK ANDA⚠️

BEBAS RENAME
JIKA SDH JADI SC BVG ATAU APA ITU BISA DI SELL 

[ THANKS USING MY BASE ]
*/
const fs = require('fs')
const path = require('path')

class DBJSON {
    constructor(file, defaults = {}) {
        this.file = file
        this.defaults = defaults
        this.ensure()
    }

    ensure() {
        const dir = path.dirname(this.file)
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
        if (!fs.existsSync(this.file)) this.write(this.defaults)
    }

    read() {
        this.ensure()
        try {
            const data = JSON.parse(fs.readFileSync(this.file, 'utf8'))
            return data && typeof data === 'object' ? data : structuredClone(this.defaults)
        } catch {
            return structuredClone(this.defaults)
        }
    }

    write(data) {
        const dir = path.dirname(this.file)
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
        const temp = `${this.file}.tmp`
        fs.writeFileSync(temp, JSON.stringify(data, null, 2))
        fs.renameSync(temp, this.file)
        return data
    }

    update(callback) {
        const data = this.read()
        const result = callback(data) || data
        this.write(result)
        return result
    }

    get(key, fallback = undefined) {
        const data = this.read()
        return key.split('.').reduce((obj, part) => obj?.[part], data) ?? fallback
    }

    set(key, value) {
        return this.update(data => {
            const parts = key.split('.')
            let target = data
            for (let i = 0; i < parts.length - 1; i++) {
                if (!target[parts[i]] || typeof target[parts[i]] !== 'object') target[parts[i]] = {}
                target = target[parts[i]]
            }
            target[parts[parts.length - 1]] = value
            return data
        })
    }
}

module.exports = DBJSON
