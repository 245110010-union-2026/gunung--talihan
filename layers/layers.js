var wms_layers = [];

var format_DesaIndonesia_0 = new ol.format.GeoJSON();
var features_DesaIndonesia_0 = format_DesaIndonesia_0.readFeatures(json_DesaIndonesia_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaIndonesia_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaIndonesia_0.addFeatures(features_DesaIndonesia_0);
var lyr_DesaIndonesia_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaIndonesia_0, 
                style: style_DesaIndonesia_0,
                popuplayertitle: 'Desa Indonesia',
                interactive: true,
                title: '<img src="styles/legend/DesaIndonesia_0.png" /> Desa Indonesia'
            });
var format_jalandesadendengluar_1 = new ol.format.GeoJSON();
var features_jalandesadendengluar_1 = format_jalandesadendengluar_1.readFeatures(json_jalandesadendengluar_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalandesadendengluar_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalandesadendengluar_1.addFeatures(features_jalandesadendengluar_1);
var lyr_jalandesadendengluar_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalandesadendengluar_1, 
                style: style_jalandesadendengluar_1,
                popuplayertitle: 'jalan desa dendeng luar',
                interactive: true,
                title: '<img src="styles/legend/jalandesadendengluar_1.png" /> jalan desa dendeng luar'
            });
var format_bangunandidesadendengluar_2 = new ol.format.GeoJSON();
var features_bangunandidesadendengluar_2 = format_bangunandidesadendengluar_2.readFeatures(json_bangunandidesadendengluar_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bangunandidesadendengluar_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bangunandidesadendengluar_2.addFeatures(features_bangunandidesadendengluar_2);
var lyr_bangunandidesadendengluar_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bangunandidesadendengluar_2, 
                style: style_bangunandidesadendengluar_2,
                popuplayertitle: 'bangunan di desa dendeng luar',
                interactive: true,
                title: '<img src="styles/legend/bangunandidesadendengluar_2.png" /> bangunan di desa dendeng luar'
            });
var format_sungaidesatalihan_3 = new ol.format.GeoJSON();
var features_sungaidesatalihan_3 = format_sungaidesatalihan_3.readFeatures(json_sungaidesatalihan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sungaidesatalihan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sungaidesatalihan_3.addFeatures(features_sungaidesatalihan_3);
var lyr_sungaidesatalihan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sungaidesatalihan_3, 
                style: style_sungaidesatalihan_3,
                popuplayertitle: 'sungai desa talihan',
                interactive: true,
                title: '<img src="styles/legend/sungaidesatalihan_3.png" /> sungai desa talihan'
            });
var format_gangdidesagunungtalihan_4 = new ol.format.GeoJSON();
var features_gangdidesagunungtalihan_4 = format_gangdidesagunungtalihan_4.readFeatures(json_gangdidesagunungtalihan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gangdidesagunungtalihan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gangdidesagunungtalihan_4.addFeatures(features_gangdidesagunungtalihan_4);
var lyr_gangdidesagunungtalihan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gangdidesagunungtalihan_4, 
                style: style_gangdidesagunungtalihan_4,
                popuplayertitle: 'gang di desa gunung talihan',
                interactive: true,
                title: '<img src="styles/legend/gangdidesagunungtalihan_4.png" /> gang di desa gunung talihan'
            });
var format_tempatibadah_5 = new ol.format.GeoJSON();
var features_tempatibadah_5 = format_tempatibadah_5.readFeatures(json_tempatibadah_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tempatibadah_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tempatibadah_5.addFeatures(features_tempatibadah_5);
var lyr_tempatibadah_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tempatibadah_5, 
                style: style_tempatibadah_5,
                popuplayertitle: 'tempat ibadah',
                interactive: true,
                title: '<img src="styles/legend/tempatibadah_5.png" /> tempat ibadah'
            });
var format_treksepedah_6 = new ol.format.GeoJSON();
var features_treksepedah_6 = format_treksepedah_6.readFeatures(json_treksepedah_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_treksepedah_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_treksepedah_6.addFeatures(features_treksepedah_6);
var lyr_treksepedah_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_treksepedah_6, 
                style: style_treksepedah_6,
                popuplayertitle: 'trek sepedah',
                interactive: true,
                title: '<img src="styles/legend/treksepedah_6.png" /> trek sepedah'
            });
var format_kelurahandesatalihan_7 = new ol.format.GeoJSON();
var features_kelurahandesatalihan_7 = format_kelurahandesatalihan_7.readFeatures(json_kelurahandesatalihan_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kelurahandesatalihan_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kelurahandesatalihan_7.addFeatures(features_kelurahandesatalihan_7);
var lyr_kelurahandesatalihan_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kelurahandesatalihan_7, 
                style: style_kelurahandesatalihan_7,
                popuplayertitle: 'kelurahan desa talihan',
                interactive: true,
                title: '<img src="styles/legend/kelurahandesatalihan_7.png" /> kelurahan desa talihan'
            });

lyr_DesaIndonesia_0.setVisible(true);lyr_jalandesadendengluar_1.setVisible(true);lyr_bangunandidesadendengluar_2.setVisible(true);lyr_sungaidesatalihan_3.setVisible(true);lyr_gangdidesagunungtalihan_4.setVisible(true);lyr_tempatibadah_5.setVisible(true);lyr_treksepedah_6.setVisible(true);lyr_kelurahandesatalihan_7.setVisible(true);
var layersList = [lyr_DesaIndonesia_0,lyr_jalandesadendengluar_1,lyr_bangunandidesadendengluar_2,lyr_sungaidesatalihan_3,lyr_gangdidesagunungtalihan_4,lyr_tempatibadah_5,lyr_treksepedah_6,lyr_kelurahandesatalihan_7];
lyr_DesaIndonesia_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_jalandesadendengluar_1.set('fieldAliases', {'id': 'id', 'nama_jln': 'nama_jln', });
lyr_bangunandidesadendengluar_2.set('fieldAliases', {'id': 'id', 'nama_bgn': 'nama_bgn', 'foto': 'foto', });
lyr_sungaidesatalihan_3.set('fieldAliases', {'id': 'id', 'nama_sng': 'nama_sng', });
lyr_gangdidesagunungtalihan_4.set('fieldAliases', {'id': 'id', 'nama_gg': 'nama_gg', });
lyr_tempatibadah_5.set('fieldAliases', {'id': 'id', 'nama_bgn': 'nama_bgn', });
lyr_treksepedah_6.set('fieldAliases', {'id': 'id', 'nama_jln': 'nama_jln', });
lyr_kelurahandesatalihan_7.set('fieldAliases', {'id': 'id', 'nama_bgn': 'nama_bgn', 'foto': 'foto', });
lyr_DesaIndonesia_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_jalandesadendengluar_1.set('fieldImages', {'id': 'TextEdit', 'nama_jln': 'TextEdit', });
lyr_bangunandidesadendengluar_2.set('fieldImages', {'id': 'TextEdit', 'nama_bgn': 'TextEdit', 'foto': 'ExternalResource', });
lyr_sungaidesatalihan_3.set('fieldImages', {'id': 'TextEdit', 'nama_sng': 'TextEdit', });
lyr_gangdidesagunungtalihan_4.set('fieldImages', {'id': 'TextEdit', 'nama_gg': 'TextEdit', });
lyr_tempatibadah_5.set('fieldImages', {'id': '', 'nama_bgn': '', });
lyr_treksepedah_6.set('fieldImages', {'id': '', 'nama_jln': '', });
lyr_kelurahandesatalihan_7.set('fieldImages', {'id': '', 'nama_bgn': '', 'foto': '', });
lyr_DesaIndonesia_0.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_jalandesadendengluar_1.set('fieldLabels', {'id': 'no label', 'nama_jln': 'no label', });
lyr_bangunandidesadendengluar_2.set('fieldLabels', {'id': 'no label', 'nama_bgn': 'no label', 'foto': 'no label', });
lyr_sungaidesatalihan_3.set('fieldLabels', {'id': 'no label', 'nama_sng': 'no label', });
lyr_gangdidesagunungtalihan_4.set('fieldLabels', {'id': 'no label', 'nama_gg': 'no label', });
lyr_tempatibadah_5.set('fieldLabels', {'id': 'no label', 'nama_bgn': 'no label', });
lyr_treksepedah_6.set('fieldLabels', {'id': 'no label', 'nama_jln': 'no label', });
lyr_kelurahandesatalihan_7.set('fieldLabels', {'id': 'no label', 'nama_bgn': 'no label', 'foto': 'no label', });
lyr_kelurahandesatalihan_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});