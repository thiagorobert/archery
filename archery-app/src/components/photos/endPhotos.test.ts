import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { endCaption, endsWithPhotos } from './endPhotos';
import { galleryOf } from './gallery';

const ends = [
  { id: 'e2', endNumber: 2, endTotal: 29 },
  { id: 'e1', endNumber: 1, endTotal: 30 },
  { id: 'e3', endNumber: 3, endTotal: 1 },
];

describe('endCaption', () => {
  it('names the end and its score', () => {
    assert.equal(endCaption(ends[1]!), 'End 1 · 30 points');
    assert.equal(endCaption(ends[2]!), 'End 3 · 1 point');
  });
});

describe('endsWithPhotos', () => {
  it('puts each picture with its end, ends in order, pictures oldest first', () => {
    const { ends: result, others } = endsWithPhotos(ends, [
      { id: 'p2', endId: 'e1', endNumber: 1, url: 'blob:2', createdAt: 20 },
      { id: 'p1', endId: 'e1', endNumber: 1, url: 'blob:1', createdAt: 10 },
      { id: 'p3', endId: 'e3', endNumber: 3, url: 'blob:3', createdAt: 30 },
    ]);
    assert.deepEqual(others, []);
    assert.deepEqual(
      result.map(({ end, photos }) => [end.id, photos.map((p) => p.key)]),
      [
        ['e1', ['p1', 'p2']],
        ['e2', []],
        ['e3', ['p3']],
      ]
    );
    const photo = result[0]!.photos[0]!;
    assert.equal(photo.alt, 'End 1 picture');
    assert.equal(photo.caption, 'End 1 · 30 points');
    assert.deepEqual(
      galleryOf(result).map((p) => p.key),
      ['p1', 'p2', 'p3']
    );
  });

  it('falls back to the end number when the end id is unknown', () => {
    const { ends: result } = endsWithPhotos(ends, [
      { id: 'p', endId: 'server-end-2', endNumber: 2, url: '/api/p' },
    ]);
    assert.deepEqual(
      result.map(({ photos }) => photos.map((p) => p.key)),
      [[], ['p'], []]
    );
  });

  it('keeps pictures of no end apart, oldest first, still shown', () => {
    const { ends: result, others } = endsWithPhotos(ends, [
      { id: 'lost2', endId: 'gone', endNumber: 9, url: '/r', createdAt: 2 },
      { id: 'lost', endId: 'nowhere', endNumber: 0, url: '/q', createdAt: 1 },
      { id: 'p', endId: 'e1', endNumber: 1, url: '/p', createdAt: 3 },
    ]);
    assert.deepEqual(
      result.map(({ photos }) => photos.map((p) => p.key)),
      [['p'], [], []]
    );
    assert.deepEqual(
      others.map((p) => [p.key, p.caption, p.alt]),
      [
        ['lost', 'Other photo', 'Session picture'],
        ['lost2', 'Other photo', 'Session picture'],
      ]
    );
  });

  it('keeps known sizes for the thumbnails', () => {
    const [first] = endsWithPhotos(ends, [
      {
        id: 'p',
        endId: 'e1',
        endNumber: 1,
        url: 'blob:p',
        width: 800,
        height: 600,
      },
      {
        id: 'q',
        endId: 'e1',
        endNumber: 1,
        url: 'blob:q',
        width: 0,
        height: 0,
      },
    ]).ends;
    assert.equal(first!.photos[0]!.width, 800);
    assert.equal(first!.photos[1]!.width, undefined);
  });
});
