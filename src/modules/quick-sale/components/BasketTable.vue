<template>
<table border='1'>
<tr><th>Ürün</th><th>Fiyat</th></tr>
<tr v-for='i in basketStore.items'>
<td>{{i.name}}</td><td>{{i.price}}</td>
</tr>
<tfoot><tr><td>Toplam</td><td>{{basketStore.total}}</td></tr></tfoot>
</table>
</template>
<script setup>
import {basketStore} from '../../../stores/basket.store'
</script>