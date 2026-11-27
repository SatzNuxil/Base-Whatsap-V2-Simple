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

function qLive() {
    return {
        key: {
            remoteJid: 'status@broadcast',
            fromMe: false,
            id: 'Satz',
            participant: '13135550002@s.whatsapp.net'
        },
        message: {
            liveLocationMessage: {
                degreesLatitude: 0,
                degreesLongitude: 0,
                sequenceNumber: {
                    low: 396078137,
                    high: 416459,
                    unsigned: false
                },
                jpegThumbnail: Buffer.alloc(0),
                caption: 'Satz - Base Botz'
            },
            messageContextInfo: {
                threadId: [],
                messageSecret: Uint8Array.from(
                    Buffer.from(
                        'uvqRZbbN1o05jNB72cYN6mF/bNapTxuneaPMLSeq+aA=',
                        'base64'
                    )
                )
            }
        }
    }
}

module.exports = { qLive }
