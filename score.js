'use strict';
const Scores = (() => {
  const create = (players = Array.from({length: 4}, (_, id) => ({id, name: 'Joueur ' + (id + 1)}))) =>
    ({players, active: players[0].id, moves: [], pending: 0, q: 0, ended: false, bonus: null});
  const valid = g => !!g && Array.isArray(g.players) && g.players.length >= 2 &&
    g.players.every(p => p && Number.isSafeInteger(p.id) && p.id >= 0 && typeof p.name === 'string') &&
    new Set(g.players.map(p => p.id)).size === g.players.length && typeof g.ended === 'boolean' &&
    (g.bonus === null || (g.ended && g.players.some(p=>p.id === g.bonus))) &&
    Number.isInteger(g.q) && g.q >= 0 && g.q * 12 <= g.pending &&
    g.players.some(p => p.id === g.active) && Array.isArray(g.moves) &&
    g.moves.every(m => m && Number.isInteger(m.value) && m.value >= 0 && m.value <= 999 &&
      Number.isInteger(m.q) && m.q >= 0 && m.q*12 <= m.value && g.players.some(p => m.id === p.id)) &&
    Number.isInteger(g.pending) && g.pending >= 0 && g.pending <= 999;
  function summary(g) {
    const byId = new Map(g.players.map(p => [p.id, {...p, total: p.id === g.bonus ? 6 : 0, turns: 0}]));
    const rounds = g.moves.map(m => {
      const row = byId.get(m.id);
      row.total += m.value;
      return ++row.turns;
    });
    const rank = Array.from(byId.values()).sort((a,b) => b.total - a.total);
    return {byId, rounds, rank, winners: rank.filter(p => p.total === rank[0].total)};
  }
  function next(g,id) {
    return g.players[(g.players.findIndex(p => p.id === id) + 1) % g.players.length].id;
  }
  function set(g,points,q = 0) {
    if (g.ended || !Number.isInteger(points) || points > 999 || points < 0) return;
    g.pending = points;
    g.q = Math.min(q, Math.floor(points / 12));
  }
  function play(g,skip = false) {
    if (g.ended || (!skip && !g.pending)) return;
    g.moves.push({id:g.active, value:skip ? 0 : g.pending, q:skip ? 0 : g.q});
    g.active = next(g,g.active);
    set(g,0);
  }
  function undo(g) {
    if (!g.ended && g.moves.length) {
      g.active = g.moves.pop().id;
      set(g,0);
    }
  }
  function remove(g,id) {
    if (g.players.length <= 2 || g.ended) return;
    if (id === g.active) {
      g.active = next(g,id);
      set(g,0);
    }
    g.players = g.players.filter(p => p.id !== id);
    g.moves = g.moves.filter(m => m.id !== id);
  }
  function finish(g,id = null) {
    if (g.ended) return;
    if (g.pending) play(g);
    g.ended = true;
    g.bonus = id;
  }
  function resume(g) {
    g.bonus = null;
    g.ended = false;
  }
  return {create,valid,summary,set,play,undo,remove,finish,resume};
})();
if (typeof module !== 'undefined') module.exports = Scores;
