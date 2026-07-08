var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Bantul_Kecamatan_Responsi_1 = new ol.format.GeoJSON();
var features_Bantul_Kecamatan_Responsi_1 = format_Bantul_Kecamatan_Responsi_1.readFeatures(json_Bantul_Kecamatan_Responsi_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bantul_Kecamatan_Responsi_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bantul_Kecamatan_Responsi_1.addFeatures(features_Bantul_Kecamatan_Responsi_1);
var lyr_Bantul_Kecamatan_Responsi_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bantul_Kecamatan_Responsi_1, 
                style: style_Bantul_Kecamatan_Responsi_1,
                popuplayertitle: 'Bantul_Kecamatan_Responsi',
                interactive: true,
    title: 'Bantul_Kecamatan_Responsi<br />\
    <img src="styles/legend/Bantul_Kecamatan_Responsi_1_0.png" /> Sangat Rendah<br />\
    <img src="styles/legend/Bantul_Kecamatan_Responsi_1_1.png" /> Rendah<br />\
    <img src="styles/legend/Bantul_Kecamatan_Responsi_1_2.png" /> Sedang<br />\
    <img src="styles/legend/Bantul_Kecamatan_Responsi_1_3.png" /> Tinggi<br />\
    <img src="styles/legend/Bantul_Kecamatan_Responsi_1_4.png" /> Sangat Tinggi<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_Bantul_Kecamatan_Responsi_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Bantul_Kecamatan_Responsi_1];
lyr_Bantul_Kecamatan_Responsi_1.set('fieldAliases', {'WADMKC': 'WADMKC', 'Penduduk M': 'Penduduk M', 'Penduduk_1': 'Penduduk_1', 'Penduduk_2': 'Penduduk_2', 'Penduduk_3': 'Penduduk_3', 'Penduduk_4': 'Penduduk_4', 'Penduduk_5': 'Penduduk_5', 'Penduduk_6': 'Penduduk_6', 'Penduduk_7': 'Penduduk_7', 'Penduduk_8': 'Penduduk_8', 'Penduduk_9': 'Penduduk_9', 'Penduduk10': 'Penduduk10', 'Penduduk11': 'Penduduk11', 'Penduduk12': 'Penduduk12', 'Penduduk13': 'Penduduk13', 'Penduduk14': 'Penduduk14', 'Penduduk15': 'Penduduk15', 'Penduduk16': 'Penduduk16', });
lyr_Bantul_Kecamatan_Responsi_1.set('fieldImages', {'WADMKC': 'TextEdit', 'Penduduk M': 'TextEdit', 'Penduduk_1': 'Hidden', 'Penduduk_2': 'Hidden', 'Penduduk_3': 'Hidden', 'Penduduk_4': 'Hidden', 'Penduduk_5': 'Hidden', 'Penduduk_6': 'Hidden', 'Penduduk_7': 'Hidden', 'Penduduk_8': 'Hidden', 'Penduduk_9': 'Hidden', 'Penduduk10': 'Hidden', 'Penduduk11': 'Hidden', 'Penduduk12': 'Hidden', 'Penduduk13': 'Hidden', 'Penduduk14': 'Hidden', 'Penduduk15': 'Hidden', 'Penduduk16': 'Hidden', });
lyr_Bantul_Kecamatan_Responsi_1.set('fieldLabels', {'WADMKC': 'inline label - always visible', 'Penduduk M': 'inline label - always visible', });
lyr_Bantul_Kecamatan_Responsi_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});