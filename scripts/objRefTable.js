const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.TileMovement,
		C3.Plugins.TiledBg,
		C3.Behaviors.solid,
		C3.Behaviors.Sin,
		C3.Plugins.Audio,
		C3.Plugins.Touch,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Acts.Wait,
		C3.Plugins.System.Acts.RestartLayout,
		C3.Plugins.Audio.Acts.Play,
		C3.Plugins.System.Cnds.CompareVar,
		C3.Plugins.Touch.Cnds.IsTouchingObject,
		C3.Behaviors.TileMovement.Acts.SimulateControl
	];
};
self.C3_JsPropNameTable = [
	{TileMovement: 0},
	{hero: 0},
	{Solid: 0},
	{TiledBackground: 0},
	{Sine: 0},
	{enemy: 0},
	{enemy2: 0},
	{biskoeetNilito: 0},
	{Sprite: 0},
	{nilito: 0},
	{Touch: 0},
	{sticker: 0},
	{sticker2: 0},
	{sticker3: 0},
	{sticker4: 0}
];

self.InstanceType = {
	hero: class extends self.ISpriteInstance {},
	TiledBackground: class extends self.ITiledBackgroundInstance {},
	enemy: class extends self.ISpriteInstance {},
	enemy2: class extends self.ISpriteInstance {},
	biskoeetNilito: class extends self.ISpriteInstance {},
	Sprite: class extends self.ISpriteInstance {},
	nilito: class extends self.IInstance {},
	Touch: class extends self.IInstance {},
	sticker: class extends self.ISpriteInstance {},
	sticker2: class extends self.ISpriteInstance {},
	sticker3: class extends self.ISpriteInstance {},
	sticker4: class extends self.ISpriteInstance {}
}