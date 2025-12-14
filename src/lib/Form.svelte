<script lang="ts">
    interface Props {
        handleUpdateData: (name: string, birthDate: string, lifeExpectancy: number) => void;
        handleCloseModal: () => void;
    }

    let { handleUpdateData, handleCloseModal }: Props = $props();

    let name = $state<string>("");

    const currYear: number = new Date().getFullYear();
    let day = $state<number>(1);
    let month = $state<number>(1);
    let year = $state<number>(currYear);

    let lifeExpectancy = $state<number>(80);

    // Generate numeric options
    const days: number[] = Array.from({ length: 31 }, (_, i) => i + 1);
    const months: string[] = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ];
    const years: number[] = Array.from({ length: 100 }, (_, i) => currYear - i);

    function formatDate(y: number, m: number, d: number): string {
        // Zero-pad month and day to ensure Safari-compatible date format (YYYY-MM-DD)
        const monthStr = String(m).padStart(2, '0');
        const dayStr = String(d).padStart(2, '0');
        return `${y}-${monthStr}-${dayStr}`;
    }
</script>

<section id="form">
    <div>
        <h4 class="text-gradient">Your Details</h4>
        <button
            aria-label="button"
            class="link-button"
            onclick={handleCloseModal}
        >
            <i class="fa-solid fa-xmark"></i>
        </button>
    </div>
    <div>
        <label for="name">Name</label>
        <input bind:value={name} type="text" id="name" required />
    </div>
    <div>
        <div>Birthday</div>
        <div class="bday">
            <select bind:value={day}>
                {#each days as d}
                    <option value={d}>{d}</option>
                {/each}
            </select>
            <select bind:value={month}>
                {#each months as monthName, mI}
                    <option value={mI + 1}>{monthName}</option>
                {/each}
            </select>
            <select bind:value={year}>
                {#each years as y}
                    <option value={y}>{y}</option>
                {/each}
            </select>
        </div>
    </div>
    <div>
        <label for="lifeExpectancy">Life Expectancy (years)</label>
        <input
            type="number"
            required
            max={120}
            id="lifeExpectancy"
            bind:value={lifeExpectancy}
        />
    </div>
    <button
        onclick={() => {
            handleUpdateData(name, formatDate(year, month, day), lifeExpectancy);
        }}>Save</button
    >
</section>
