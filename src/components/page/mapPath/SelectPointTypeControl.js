// 确认,取消操作覆盖物
function SelectPointTypeControl(data) {
  this.onSelectType = data.onSelectType;
  this.point = data.point;
}

SelectPointTypeControl.prototype = new BMapGL.Overlay();

SelectPointTypeControl.prototype.initialize = function (map) {
  this._map = map;
  const div = this.div = document.createElement('div');
  div.className = 'selectPointTypeControl';
  const html = '<div class="control-btns"><div class="turnPoint">拐点</div><div class="taskPoint">任务点</div></div>';
  div.innerHTML = html;
  this._map.getPanes().floatPane.appendChild(div);
  this._bindEvents();
  return div;
};

SelectPointTypeControl.prototype._bindEvents = function () {
  const turnPoint = this.div.querySelector('.turnPoint');
  const taskPoint = this.div.querySelector('.taskPoint');
  turnPoint.addEventListener('click', () => {
    this.onSelectType(3);
  });
  taskPoint.addEventListener('click', () => {
    this.onSelectType(2);
  });
};

SelectPointTypeControl.prototype.draw = function () {
  var map = this._map,
      pixel = map.pointToOverlayPixel(this.point);
  this.div.style.left = pixel.x - 54 + 'px';
  this.div.style.top = pixel.y - 44 + 'px';
};

export default SelectPointTypeControl;